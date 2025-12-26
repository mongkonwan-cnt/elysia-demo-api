import { t } from 'elysia'

export const UserModel = {
    user: t.Object({
        id: t.Number(),
        username: t.String()
    }),

    userList: t.Array(
        t.Object({
        id: t.Number(),
        username: t.String()
        })
    ),
    
    notFound: t.Object({ message: t.String() })
}
