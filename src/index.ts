import express from "express";
import cors from "cors";
import http from "http";
import { validateAllEnv } from "./config/validation/validate-env.config";
import { GlobalDataSource } from "./data-sources/global.data-source";
import routes from "./routes";
import { errorMiddleware } from "./middlewares/error";
import { loadServerEnv } from "./config/env/server-env.config";

try {
  validateAllEnv();
  console.log("✅ Todas as variáveis de ambiente foram validadas com sucesso!");
} catch (err: any) {
  console.error("❌ Erro de configuração detectado:");
  console.error(`➡️ ${err.message}`);
  process.exit(1);
}

GlobalDataSource.initialize()
  .then(() => {
    const app = express();

    app.use(cors());

    app.use(express.json());
    app.use(routes);

    app.use(errorMiddleware);

    const { port } = loadServerEnv();

    const server = http.createServer(app);

    server.listen(port, () => {
      console.log(`🚀 Server is running at http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.log(error);
  });
