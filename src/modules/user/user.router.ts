import { Router } from "express";
import { UserController } from "./user.controller";
import { authMiddleware } from "../../middlewares/authMiddleware";

const userRouter: Router = Router();

const RoutesClass = new UserController();

userRouter.post("", RoutesClass.create);

userRouter.use(authMiddleware);

export default userRouter;
