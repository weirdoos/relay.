import { IsEmail, IsString, Length, MinLength } from 'class-validator';

export class RegisterDto {
  @IsString({ message: 'имя должно быть строкой' })
  @Length(2, 50, {
    message: 'имя должно быть не короче 2-х и не длиннее 50-ти символов',
  })
  username: string;

  @IsEmail({}, { message: 'Неккоректный почтовый адрес' })
  email: string;

  @IsString()
  @MinLength(8, { message: 'Пароль должен содержать не менее 8-х символов' })
  password: string;
}
