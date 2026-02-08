import { NextFunction, Request, Response } from "express";
import { Not } from "typeorm";
import jwt, { JwtPayload } from "jsonwebtoken";
import { BadRequestError, UnauthorizedError } from "../helpers/api-errors";
import { UserTokenTypesEnum } from "../modules/user-token/enums/types.enum";
import { userTokenRepository } from "../modules/user-token/user-token.repository";
import { userRepository } from "../modules/user/user.repository";
import { UserStatusEnum } from "../modules/user/enums/status.enum";

export const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { authorization } = req.headers;

  if (!authorization) return next();

  if (!authorization.startsWith("Bearer ")) {
    throw new UnauthorizedError("Invalid authorization format");
  }

  const token = authorization.split(" ")[1];
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new BadRequestError("JWT secret not defined in environment");
  }

  try {
    const decodedToken = jwt.verify(token, secret) as JwtPayload;

    const userToken = await userTokenRepository.findOneBy({
      user_id: decodedToken.id,
      type: UserTokenTypesEnum.LOGIN,
    });

    if (!userToken || userToken.token !== token) {
      throw new UnauthorizedError("Invalid token");
    }

    const user = await userRepository.findOneBy({
      id: userToken.user_id,
      status: Not(UserStatusEnum.DELETED),
    });

    if (!user) {
      throw new UnauthorizedError("User not found");
    }

    req.user = user;
    req.userToken = userToken;

    next();
  } catch (error: any) {
    if (error instanceof jwt.TokenExpiredError) {
      throw new UnauthorizedError("Expired token");
    } else if (error instanceof jwt.JsonWebTokenError) {
      throw new UnauthorizedError("Invalid token");
    } else {
      throw new UnauthorizedError("Unauthorized");
    }
  }
};
