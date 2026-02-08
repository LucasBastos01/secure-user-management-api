import { Router } from "express";
import { AuthController } from "./auth.controller";
import { authMiddleware } from "../../middlewares/authMiddleware";

const authRouter: Router = Router();

const RoutesClass = new AuthController();

authRouter.post("/login", RoutesClass.login);

authRouter.use(authMiddleware);

authRouter.post("/logout", RoutesClass.logout);
authRouter.get("/profile", RoutesClass.getProfile);

export default authRouter;
