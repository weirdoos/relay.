import { IsEmail, IsString, Length, MinLength } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'Неккоректный почтовый адрес' })
  email: string;

  @IsString()
  @MinLength(8, { message: 'Пароль должен содержать не менее 8-х символов' })
  password: string;
}
