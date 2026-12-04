import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsUrl, Length } from 'class-validator';

export class UpdateUserDto {
  @IsOptional()
  @IsString({ message: 'Имя должно быть строкой' })
  @Length(0, 50, { message: 'Имя не может превышать 50 символов' })
  @ApiProperty({
    example: 'user',
    description: 'Имя пользователя',
  })
  username?: string;

  @IsOptional()
  @IsString({ message: 'Биография должна быть строкой' })
  @Length(0, 200, { message: 'Био не может превышать 200 символов' })
  @ApiProperty({
    example: 'абсолютно любые слова',
    description: 'Био пользователя',
  })
  bio?: string;

  @IsOptional()
  @IsUrl({}, { message: 'Неправильный формат URL' })
  @ApiProperty({
    example: 'http://...',
    description: 'Адрес Аватарки',
  })
  avatarUrl?: string;
}
