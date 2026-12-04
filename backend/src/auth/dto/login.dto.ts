import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'Неккоректный почтовый адрес' })
  @ApiProperty({
    example: 'user@example.com',
    description: 'Электронная почта',
  })
  email: string;

  @IsString()
  @MinLength(8, { message: 'Пароль должен содержать не менее 8-х символов' })
  @ApiProperty({
    example: 'user12345678',
    description: 'Пароль',
  })
  password: string;
}
