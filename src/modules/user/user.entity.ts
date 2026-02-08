import {
  Column,
  Entity,
  BeforeInsert,
  PrimaryColumn,
} from "typeorm";
import { v7 as uuidv7 } from "uuid";
import { UserTypesEnum } from "./enums/types.enum";
import { UserStatusEnum } from "./enums/status.enum";
import { BaseEntity } from "../../common/base-entity.common";

@Entity("users")
export class User extends BaseEntity {
  @PrimaryColumn({ name: "id", type: "char", length: 36, unique: true })
  id!: string;

  @BeforeInsert()
  generateUUID() {
    this.id = uuidv7();
  }

  @Column({ name: "name", type: "varchar", length: 255 })
  name!: string;

  @Column({ name: "email", type: "varchar", length: 255 })
  email!: string;

  @Column({ name: "password", type: "varchar", length: 100 })
  password!: string;

  @Column({
    name: "type",
    type: "enum",
    enum: UserTypesEnum,
    default: UserTypesEnum.USER,
  })
  type!: UserTypesEnum;

  @Column({
    name: "status",
    type: "enum",
    enum: UserStatusEnum,
    default: UserStatusEnum.INACTIVE,
  })
  status!: UserStatusEnum;
}
