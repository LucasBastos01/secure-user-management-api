import { GlobalDataSource } from "../../data-sources/global.data-source";
import { User } from "./user.entity";


export const userRepository = GlobalDataSource.getRepository(User);
