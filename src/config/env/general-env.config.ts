import "dotenv/config";

export function loadGeneralEnv() {
  const roundsEnv = process.env.BCRYPT_SALT_ROUNDS;
  const rounds = roundsEnv ? parseInt(roundsEnv, 10) : 12;

  const requiredVars = [
    "CRYPTOJS_SECRETE",
    "CRYPTOJS_IV_LENGTH",
    "PROJECT_NAME",
    "ADMIN_NAME",
    "ADMIN_EMAIL",
  ];

  const missing = requiredVars.filter(
    (v) =>
      process.env[v] === undefined ||
      process.env[v] === null ||
      process.env[v]?.trim() === "",
  );

  if (missing.length > 0) {
    console.error(
      `❌ Erro de configuração geral:\n➡️ 🌐 Variáveis gerais faltando: ${missing.join(", ")}`,
    );
    process.exit(1);
  }

  const cryptoKey = process.env.CRYPTOJS_SECRETE!;
  if (cryptoKey.length !== 32) {
    console.error(
      `❌ Erro de configuração geral:\n➡️ 🌐 CRYPTOJS_SECRETE deve ter exatamente 32 caracteres`,
    );
    process.exit(1);
  }

  const ivLength = parseInt(process.env.CRYPTOJS_IV_LENGTH!, 10);
  if (isNaN(ivLength) || ivLength <= 0) {
    console.error(
      `❌ Erro de configuração geral:\n➡️ 🌐 CRYPTOJS_IV_LENGTH deve ser um número positivo`,
    );
    process.exit(1);
  }

  const adminName = process.env.ADMIN_NAME!;
  const adminEmail = process.env.ADMIN_EMAIL!;

  const projectName = process.env.PROJECT_NAME!;

  return {
    bcryptRounds: rounds,
    cryptojsSecret: cryptoKey,
    cryptoIvLength: ivLength,
    adminName,
    adminEmail,
    projectName,
  };
}
