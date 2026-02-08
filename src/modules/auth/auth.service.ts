import { userTokenRepository } from "../user-token/user-token.repository";
import bcrypt from "bcrypt";
import { UserTokenTypesEnum } from "../user-token/enums/types.enum";
import jwt from "jsonwebtoken";
import { LoginRequestDTO } from "./dto/request-login.dto";
import { userRepository } from "../user/user.repository";
import { UserStatusEnum } from "../user/enums/status.enum";
import { Not } from "typeorm";
import { BadRequestError } from "../../helpers/api-errors";

export class AuthService {
  async login(dto: LoginRequestDTO) {
    const user = await userRepository.findOneBy({
      email: dto.email,
      status: Not(UserStatusEnum.DELETED),
    });

    if (!user) throw new BadRequestError("Invalid email or password");

    if (
      user.status === UserStatusEnum.INACTIVE ||
      user.status === UserStatusEnum.DELETED
    ) {
      const statusMessages: Record<string, string> = {
        [UserStatusEnum.INACTIVE]: "Account is inactive",
        [UserStatusEnum.DELETED]: "Access denied",
      };
      throw new BadRequestError(statusMessages[user.status]);
    }

    const isPasswordValid = await bcrypt.compare(dto.password, user.password);
    if (!isPasswordValid)
      throw new BadRequestError("Invalid email or password");

    const tokenExpiresIn = process.env.JWT_EXPIRES_IN || "1d";

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET as string, {
      expiresIn: tokenExpiresIn as any,
    });

    const decodedToken = jwt.decode(token) as { exp: number };
    const tokenExpiryDate = new Date(decodedToken.exp * 1000);

    let userToken = await userTokenRepository.findOneBy({
      user_id: user.id,
      type: UserTokenTypesEnum.LOGIN,
    });

    if (userToken) {
      userToken.token = token;
      userToken.expires_at = tokenExpiryDate;
      userToken.type = UserTokenTypesEnum.LOGIN;
      userToken.updated_user_id = user.id;
    } else {
      userToken = userTokenRepository.create({
        user_id: user.id,
        token: token,
        expires_at: tokenExpiryDate,
        type: UserTokenTypesEnum.LOGIN,
        created_user_id: user.id,
      });
    }
    await userTokenRepository.save(userToken);
    return {
      user,
      token,
    };
  }

  async invalidateUserLoginToken(token: string) {
    if (!token) return;

    const userToken = await userTokenRepository.findOneBy({
      token: token,
      type: UserTokenTypesEnum.LOGIN,
    });

    if (!userToken) return;

    userToken.token = null;
    userToken.expires_at = null;

    await userTokenRepository.save(userToken);
  }
}
