import { loadGeneralEnv } from "../env/general-env.config";
import { loadGlobalEnv } from "../env/global-env.config";
import { loadJwtEnv } from "../env/jwt-env.config";
import { loadServerEnv } from "../env/server-env.config";


export function validateAllEnv() {
  const globalEnv = loadGlobalEnv();
  const jwtEnv = loadJwtEnv();
  const generalEnv = loadGeneralEnv();
  const serverEnv = loadServerEnv();

  return { globalEnv, jwtEnv, generalEnv, serverEnv };
}
