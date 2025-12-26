import Elysia, { t } from 'elysia'

export const health = new Elysia({ prefix: '/health' })
    .get(
        '/check',
    () => {
        return { status: 'ok' }
    },
    {
        response: {
            200: t.Object({
                status: t.String()
            })
        }
    }
)
