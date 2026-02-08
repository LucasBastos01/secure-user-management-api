import "dotenv/config";

export type ServerEnv = Readonly<{ port: number }>;

export function loadServerEnv(): ServerEnv {
  const port = parseInt(process.env.SERVER_PORT || "3018", 10);
  if (isNaN(port))
    throw new Error(`SERVER_PORT inválido: ${process.env.SERVER_PORT}`);
  return { port };
}
