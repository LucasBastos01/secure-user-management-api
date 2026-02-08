import { UserToken } from "../modules/user-token/user-token.entity.ts";
import { User } from "../modules/user/user.entity.ts";

declare global {
  namespace Express {
    export interface Request {
      user: User;
      userToken: UserToken;
    }
  }
}
