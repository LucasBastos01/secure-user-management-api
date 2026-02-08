import { MigrationInterface, QueryRunner } from "typeorm";

export class Default1770495860533 implements MigrationInterface {
    name = 'Default1770495860533'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`users\` (\`created_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`created_user_id\` char(36) NULL, \`updated_at\` timestamp(6) NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`updated_user_id\` char(36) NULL, \`deleted_at\` timestamp(6) NULL, \`deleted_user_id\` char(36) NULL, \`id\` char(36) NOT NULL, \`name\` varchar(255) NOT NULL, \`email\` varchar(255) NOT NULL, \`password\` varchar(100) NOT NULL, \`type\` enum ('user', 'admin') NOT NULL DEFAULT 'user', \`status\` enum ('active', 'inactive', 'deleted') NOT NULL DEFAULT 'inactive', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`user_token\` (\`created_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`created_user_id\` char(36) NULL, \`updated_at\` timestamp(6) NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`updated_user_id\` char(36) NULL, \`deleted_at\` timestamp(6) NULL, \`deleted_user_id\` char(36) NULL, \`id\` char(36) NOT NULL, \`token\` varchar(512) NULL, \`type\` enum ('login') NOT NULL, \`expires_at\` timestamp NULL, \`user_id\` char(36) NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`user_token\` ADD CONSTRAINT \`FK_79ac751931054ef450a2ee47778\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE RESTRICT ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`user_token\` DROP FOREIGN KEY \`FK_79ac751931054ef450a2ee47778\``);
        await queryRunner.query(`DROP TABLE \`user_token\``);
        await queryRunner.query(`DROP TABLE \`users\``);
    }

}
