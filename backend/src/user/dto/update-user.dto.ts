import { PartialType } from '@nestjs/mapped-types';
import { IsOptional, IsString, IsUrl, Length } from 'class-validator';

export class UpdateUserDto {
  @IsOptional()
  @IsString({ message: 'Имя должно быть строкой' })
  @Length(0, 50, { message: 'Имя не может превышать 50 символов' })
  username?: string;

  @IsOptional()
  @IsString({ message: 'Биография должна быть строкой' })
  @Length(0, 200, { message: 'Био не может превышать 200 символов' })
  bio?: string;

  @IsOptional()
  @IsUrl({}, { message: 'Неправильный формат URL' })
  avatarUrl?: string;
}
