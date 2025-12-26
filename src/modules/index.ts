import { auth } from "./auth/index";
import { health } from "./health";
import { user } from "./user/index";
import Elysia from "elysia";

export const modules = new Elysia({name: "modules" })
    .use(health)
    .use(auth)
    .use(user);