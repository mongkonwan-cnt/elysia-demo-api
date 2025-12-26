import Elysia, { t } from 'elysia'
import { AuthModel } from '../model'
import { AuthService } from '../service'

export const signInRoute = new Elysia({ name: 'auth.signIn' })
    .post(
        '/sign-in',
        async ({ body, cookie: { session }, set }) => {
            const response = await AuthService.signIn(body)

            if (!response.success) {
                set.status = 400
                return response
            }

            session.value = response.token
            return response
        },
        {
            body: AuthModel.signInBody,
            cookie: t.Cookie({
                session: t.Optional(t.String())
            }),
            response: {
                200: AuthModel.signInResponse,
                400: AuthModel.messageResponse
            }
        }
    )
