import { validate, ValidationError } from "class-validator";
import { plainToInstance } from "class-transformer";
import { UnprocessableEntityError } from "../helpers/api-errors";

export abstract class BaseDto {
  constructor(dto: any) {
    Object.assign(
      this,
      plainToInstance(this.constructor as any, dto, {
        enableImplicitConversion: true,
      }),
    );
  }

  protected async validateDto() {
    const errors = await validate(this, {
      whitelist: true,
      forbidNonWhitelisted: true,
      forbidUnknownValues: false,
    });

    if (errors.length > 0) {
      const messages = extractValidationErrors(errors);

      throw new UnprocessableEntityError("Validation failed", messages);
    }
  }

  static async create<T extends BaseDto>(
    this: new (dto: any) => T,
    dto: any,
  ): Promise<T> {
    const instance = new this(dto);
    await instance.validateDto();
    return instance;
  }
}

function extractValidationErrors(
  errors: ValidationError[],
  parentPath = "",
): string[] {
  const result: string[] = [];

  for (const error of errors) {
    const propertyPath = parentPath
      ? `${parentPath}.${error.property}`
      : error.property;

    if (error.constraints) {
      result.push(
        ...Object.values(error.constraints).map(
          (message) => `${propertyPath}: ${message}`,
        ),
      );
    }

    if (error.children && error.children.length > 0) {
      result.push(...extractValidationErrors(error.children, propertyPath));
    }
  }

  return result;
}
