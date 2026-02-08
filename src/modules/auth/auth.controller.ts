import { Request, Response } from "express";
import { BadRequestError } from "../../helpers/api-errors";
import { LoginRequestDTO } from "./dto/request-login.dto";
import { successResponse } from "../../helpers/api-success";
import { AuthService } from "./auth.service";
import { toLoginResponse } from "./resources/response-login.resource";
import { toUserResponse } from "../user/resources/response-user.resource";

export class AuthController {
  async login(req: Request, res: Response) {
    const dto = await LoginRequestDTO.create(req.body);
    const authService = new AuthService();
    const login = await authService.login(dto);

    successResponse(res, "Login realizando com sucesso", {
      user: toLoginResponse(login.user),
      token: login.token,
    });
  }

  async logout(req: Request, res: Response) {
    const authHeader = req.headers.authorization;
    if (!authHeader) throw new BadRequestError("Token não fornecido");

    const token = authHeader.split(" ")[1];
    if (!token) throw new BadRequestError("Token não fornecido");

    const authService = new AuthService();
    await authService.invalidateUserLoginToken(token);

    return successResponse(res, "Logout realizado com sucesso", null);
  }

  async getProfile(req: Request, res: Response) {
    const user = req.user;
    const userResponse = toUserResponse(user);
    successResponse(res, "Perfil obtido com sucesso", userResponse);
  }
}
