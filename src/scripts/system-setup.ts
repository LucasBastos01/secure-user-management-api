import "reflect-metadata";
import { validateAllEnv } from "../config/validation/validate-env.config";
import { GlobalDataSource } from "../data-sources/global.data-source";
import { createAdmin } from "./seeds/seed-create-user-initial";

/**
 * Função principal de bootstrap
 */
async function main() {
  console.log("🔐 Validando variáveis de ambiente...");
  validateAllEnv();
  console.log("✅ Variáveis de ambiente validadas com sucesso!");

  console.log("\n🚀 INICIANDO BOOTSTRAP DE DEPLOY");
  console.log("============================================================");

  console.log("📦 Inicializando conexão global...");
  await GlobalDataSource.initialize();

  console.log("📜 Executando migrations globais...");
  await GlobalDataSource.runMigrations();

  console.log("👤 Validando usuários administrativos...");
  await createAdmin();

  console.log("\n🎉 BOOTSTRAP FINALIZADO COM SUCESSO");
  console.log("============================================================\n");

  // 🔥 ISSO AQUI É O QUE ESTAVA FALTANDO
  await GlobalDataSource.destroy();
}

main().catch(async (err) => {
  console.error("\n❌ ERRO DURANTE BOOTSTRAP DO DEPLOY");
  console.error(`➡️ ${err.message}`);

  if (GlobalDataSource.isInitialized) {
    await GlobalDataSource.destroy();
  }

  process.exit(1);
});
