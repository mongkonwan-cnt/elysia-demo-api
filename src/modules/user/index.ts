import { Elysia } from 'elysia'
import { UserService } from './service'
import { UserModel } from './model'

export const user = new Elysia({ name: 'user' })
    .get(
        '/users', () => UserService.getAll(), {
        response: UserModel.userList
    }
    )

    .get(
        '/users/:id',
        ({ params, set }) => {
            const user = UserService.getById(Number(params.id))
                if (!user) {
                    set.status = 404
                    return { message: 'User not found' }
                }
                return user
            }, {
            response: {
                200: UserModel.user,
                404: UserModel.notFound
            }
        }
    )
