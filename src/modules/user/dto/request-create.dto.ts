import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
} from "class-validator";
import { BaseDto } from "../../../common/base-dto.common";
import { UserTypesEnum } from "../enums/types.enum";

export class CreateUserDTO extends BaseDto {
  @IsString({ message: "Nome é obrigatório e deve ser uma string." })
  @IsNotEmpty({ message: "Nome não pode estar vazio." })
  name!: string;

  @IsEmail({}, { message: "Email deve ser válido." })
  @IsNotEmpty({ message: "Email não pode estar vazio." })
  email!: string;

  @IsString({ message: "Senha é obrigatória e deve ser uma string." })
  @IsNotEmpty({ message: "Senha não pode estar vazia." })
  password!: string;

  @IsString({
    message: "Confirmação de senha é obrigatória e deve ser uma string.",
  })
  @IsNotEmpty({ message: "Confirmação de senha não pode estar vazia." })
  confirm_password!: string;

  @IsEnum(UserTypesEnum, { message: "Tipo de usuário inválido." })
  @IsOptional()
  type?: UserTypesEnum;
}
