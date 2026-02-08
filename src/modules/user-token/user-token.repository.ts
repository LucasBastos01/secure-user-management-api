import { GlobalDataSource } from "../../data-sources/global.data-source";
import { UserToken } from "./user-token.entity";


export const userTokenRepository = GlobalDataSource.getRepository(UserToken);
