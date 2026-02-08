import {
  Column,
  Entity,
  BeforeInsert,
  PrimaryColumn,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { v7 as uuidv7 } from "uuid";
import { UserTokenTypesEnum } from "./enums/types.enum";
import { User } from "../user/user.entity";
import { BaseEntity } from "../../common/base-entity.common";

@Entity("user_token")
export class UserToken extends BaseEntity {
  @PrimaryColumn({ name: "id", type: "char", length: 36, unique: true })
  id!: string;

  @BeforeInsert()
  generateUUID() {
    this.id = uuidv7();
  }

  @Column({ name: "token", type: "varchar", length: 512, nullable: true })
  token?: string | null;

  @Column({
    name: "type",
    type: "enum",
    enum: UserTokenTypesEnum,
    nullable: false,
  })
  type!: UserTokenTypesEnum;

  @Column({ name: "expires_at", type: "timestamp", nullable: true })
  expires_at?: Date | null;

  @Column({ name: "user_id", type: "char", length: 36, nullable: false })
  user_id!: string;

  @ManyToOne(() => User, { nullable: false, onDelete: "RESTRICT" })
  @JoinColumn({ name: "user_id" })
  user!: User;
}
