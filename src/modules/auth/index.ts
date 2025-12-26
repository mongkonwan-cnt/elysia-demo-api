import { Elysia } from 'elysia'
import { signInRoute } from './routes/sign-in'
import { signOutRoute } from './routes/sign-out'

export const auth = new Elysia({ prefix: '/auth' })
    .use(signInRoute)
    .use(signOutRoute)