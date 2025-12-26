import { t } from 'elysia'

export const AuthModel = {
    signOutSession: t.Object({
        value: t.String(),
    }),

    signInBody: t.Object({
        username: t.String(),
        password: t.String(),
    }),

    signInResponse: t.Object({
        success: t.Boolean(),
        user: t.Object({
        id: t.Number(),
        username: t.String(),
        }),
        message: t.Optional(t.String()),
    }),

    messageResponse: t.Object({
        success: t.Boolean(),
        message: t.String(),
    }),
}