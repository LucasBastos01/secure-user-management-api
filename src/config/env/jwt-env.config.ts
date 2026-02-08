import "dotenv/config";

export type JwtEnv = Readonly<{
  secret: string;
  expiresIn: string;
}>;

export function loadJwtEnv(): JwtEnv {
  const required = ["JWT_SECRET", "JWT_EXPIRES_IN"];

  const missing = required.filter((v) => !process.env[v]);
  if (missing.length) {
    throw new Error(`🔐 Variáveis JWT faltando: ${missing.join(", ")}`);
  }

  return {
    secret: process.env.JWT_SECRET!,
    expiresIn: process.env.JWT_EXPIRES_IN!,
  };
}
