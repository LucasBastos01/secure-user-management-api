import {
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  Column,
} from "typeorm";

export abstract class BaseEntity {
  @CreateDateColumn({ name: "created_at", type: "timestamp" })
  created_at!: Date;

  @Column({ name: "created_user_id", type: "char", length: 36, nullable: true })
  created_user_id!: string | null;

  @UpdateDateColumn({ name: "updated_at", type: "timestamp", nullable: true })
  updated_at!: Date | null;

  @Column({ name: "updated_user_id", type: "char", length: 36, nullable: true })
  updated_user_id!: string | null;

  @DeleteDateColumn({ name: "deleted_at", type: "timestamp", nullable: true })
  deleted_at!: Date | null;

  @Column({ name: "deleted_user_id", type: "char", length: 36, nullable: true })
  deleted_user_id!: string | null;
}
