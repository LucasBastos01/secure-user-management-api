import "dotenv/config";
import { SupportedDbType, supportedDbTypes } from "./supported-databases.config";

export type GlobalEnv = Readonly<{
  dbType: SupportedDbType;
  dbHost: string;
  dbUser: string;
  dbPass: string;
  dbName: string;
  dbPort: number;
  dbContainerName: string;
}>;

export function loadGlobalEnv(): GlobalEnv {
  const requiredVars = [
    "GLOBAL_DB_HOST",
    "GLOBAL_DB_USER",
    "GLOBAL_DB_PASS",
    "GLOBAL_DB_NAME",
    "GLOBAL_DB_TYPE",
    "GLOBAL_DB_CONTAINER_NAME",
  ];

  const missing = requiredVars.filter((v) => !process.env[v]);
  if (missing.length) {
    throw new Error(
      `🌐 Variáveis do banco global faltando: ${missing.join(", ")}`,
    );
  }

  const dbType = process.env.GLOBAL_DB_TYPE!;
  if (!supportedDbTypes.includes(dbType as SupportedDbType)) {
    throw new Error(`GLOBAL_DB_TYPE inválido: ${dbType}`);
  }

  const dbPort = parseInt(process.env.GLOBAL_DB_PORT || "3306", 10);
  if (isNaN(dbPort))
    throw new Error(`GLOBAL_DB_PORT inválido: ${process.env.GLOBAL_DB_PORT}`);

  return {
    dbType: dbType as SupportedDbType,
    dbHost: process.env.GLOBAL_DB_HOST!,
    dbUser: process.env.GLOBAL_DB_USER!,
    dbPass: process.env.GLOBAL_DB_PASS!,
    dbName: process.env.GLOBAL_DB_NAME!,
    dbContainerName: process.env.GLOBAL_DB_CONTAINER_NAME!,
    dbPort,
  };
}
