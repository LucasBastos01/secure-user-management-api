import { Request, Response } from "express";
import { UserService } from "./user.service";
import { CreateUserDTO } from "./dto/request-create.dto";
import { toCreateUserResponse } from "./resources/response-create.resource";
import { successCreate } from "../../helpers/api-success";

export class UserController {
  async create(req: Request, res: Response) {
    const dto = await CreateUserDTO.create(req.body);
    const userService = new UserService();
    const user = await userService.create(dto);
    const userFormatted = toCreateUserResponse(user);
    successCreate(res, "Usuário criado com sucesso", userFormatted);
  }
}
