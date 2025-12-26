import { Elysia } from 'elysia'
import { app } from './app'

new Elysia({ prefix: '/api' })
    .use(app)
    .listen(3000)

console.log('🚀 API listening on http://localhost:3000')