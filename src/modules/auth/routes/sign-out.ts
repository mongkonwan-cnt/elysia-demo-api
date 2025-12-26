import Elysia, { t } from "elysia"
import { AuthModel } from "../model"
import { AuthService } from "../service"

export const signOutRoute = new Elysia({ name: 'auth.signOut' })
    .post(
        '/sign-out',
        async ({ cookie: { session } }) => {
            const token = session.value

            if (!token) {
                return { success: false, message: 'No session' }
            }

            const response = await AuthService.signOut(token)

            session.remove()

            return response
        }, 
        {
            cookie: t.Cookie({
                session: t.Optional(t.String())
            }),
            response: {
                200: AuthModel.messageResponse,
                400: AuthModel.messageResponse
            }
        }
    )