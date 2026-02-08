import "reflect-metadata";
import { loadGlobalEnv } from "../config/env/global-env.config";
import { DataSource } from "typeorm";
import { globalEntities } from "./global-entities";


let globalEnv;

try {
  globalEnv = loadGlobalEnv();
} catch (err: any) {
  console.error("❌ Erro de configuração no banco GLOBAL:");
  console.error(`➡️ ${err.message}`);
  process.exit(1);
}

export const GlobalDataSource = new DataSource({
  type: globalEnv.dbType,
  host: globalEnv.dbHost,
  port: globalEnv.dbPort,
  username: globalEnv.dbUser,
  password: globalEnv.dbPass,
  database: globalEnv.dbName,
  entities: globalEntities,
  migrations: [__dirname + "/../migrations/*{.ts,.js}"],
  synchronize: false,
  logging: false,
});
