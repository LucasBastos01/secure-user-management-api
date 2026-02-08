export const supportedDbTypes = [
  "mysql",
  "postgres",
  "mariadb",
  "sqlite",
  "mssql",
  "oracle",
  "mongodb",
  "sap",
  "spanner",
] as const;

export type SupportedDbType = (typeof supportedDbTypes)[number];
