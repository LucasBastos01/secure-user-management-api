import {
  IsEmail,
  IsNotEmpty,
  IsString,
} from "class-validator";
import { BaseDto } from "../../../common/base-dto.common";

export class LoginRequestDTO extends BaseDto {
  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @IsString()
  @IsNotEmpty()
  password!: string;
}
