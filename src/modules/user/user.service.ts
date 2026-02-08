import { EntityManager, Not } from "typeorm";
import bcrypt from "bcrypt";
import { CreateUserDTO } from "./dto/request-create.dto";
import { User } from "./user.entity";
import { userRepository } from "./user.repository";
import { UserStatusEnum } from "./enums/status.enum";
import { UserTypesEnum } from "./enums/types.enum";
import { loadGeneralEnv } from "../../config/env/general-env.config";

export class UserService {
  async create(dto: CreateUserDTO, manager?: EntityManager): Promise<User> {
    const userRepo = manager ? manager.getRepository(User) : userRepository;
    if (dto.email) {
      const emailExists = await userRepo.findOne({
        where: { email: dto.email, status: Not(UserStatusEnum.DELETED) },
      });
      if (emailExists) {
        throw new Error("Email already exists");
      }
    }

    if (dto.password !== dto.confirm_password) {
      throw new Error("Passwords do not match");
    }

    const { bcryptRounds } = loadGeneralEnv();
    const hashPassword = await bcrypt.hash(dto.password, bcryptRounds);

    const created = userRepo.create({
      name: dto.name,
      email: dto.email,
      password: hashPassword,
      status: UserStatusEnum.ACTIVE,
      type: dto.type ?? UserTypesEnum.USER,
    });

    return await userRepo.save(created);
  }
}
