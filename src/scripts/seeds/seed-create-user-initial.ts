import { CreateUserDTO } from "../../modules/user/dto/request-create.dto";
import { User } from "../../modules/user/user.entity";
import { UserService } from "../../modules/user/user.service";
import { UserTypesEnum } from "../../modules/user/enums/types.enum";
import { EntityManager } from "typeorm";
import { loadGeneralEnv } from "../../config/env/general-env.config";
import { GlobalDataSource } from "../../data-sources/global.data-source";
import { generateAccessPassword } from "../../utils/globalFunctions";

async function createUser(
  manager: EntityManager,
  name: string,
  email: string,
  type: UserTypesEnum,
) {
  const userService = new UserService();
  const password = await generateAccessPassword();

  const dto = await CreateUserDTO.create({
    name,
    email,
    password: String(password),
    confirm_password: String(password),
    type,
  });

  const user = await userService.create(dto, manager);

  return { user, password };
}

/**
 * ===============================
 * ADMIN
 * ===============================
 */
export async function createAdmin() {
  console.log("\n🔍 Verificando existência de Admin...");

  if (!GlobalDataSource.isInitialized) {
    await GlobalDataSource.initialize();
  }

  const { adminName, adminEmail } = loadGeneralEnv();

  const queryRunner = GlobalDataSource.createQueryRunner();
  await queryRunner.connect();
  await queryRunner.startTransaction();

  try {
    const userRepo = queryRunner.manager.getRepository(User);

    const existing = await userRepo.findOne({
      where: { type: UserTypesEnum.ADMIN },
    });

    if (existing) {
      console.log("⏭️  Admin já existe.");
      await queryRunner.commitTransaction();
      return;
    }

    console.log("🚨 Nenhum Admin encontrado. Criando...");

    const { user, password } = await createUser(
      queryRunner.manager,
      adminName,
      adminEmail,
      UserTypesEnum.ADMIN,
    );

    await queryRunner.commitTransaction();

    console.log(
      "\n============================================================",
    );
    console.log("🚨  CREDENCIAIS DO ADMIN  🚨");
    console.log("============================================================");
    console.log(`📧 EMAIL: ${user.email}`);
    console.log(`🔑 SENHA: ${password}`);
    console.log(
      "============================================================\n",
    );
  } catch (err) {
    await queryRunner.rollbackTransaction();
    console.error("❌ Erro ao criar Admin", err);
    throw err;
  } finally {
    await queryRunner.release();
  }
}
