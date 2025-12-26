import { Elysia } from 'elysia'
import { modules } from './modules'

export const app = new Elysia({ name: 'app', prefix: '/v1' })
    .use(modules)