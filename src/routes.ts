import { Router } from "express";

import userRouter from "./modules/user/user.router";
import authRouter from "./modules/auth/auth.router";

const routes: Router = Router();

routes.use("/users", userRouter);
routes.use("/auth", authRouter);

export default routes;
