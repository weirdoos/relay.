import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, Length, MinLength } from 'class-validator';

export class RegisterDto {
  @IsString({ message: 'имя должно быть строкой' })
  @Length(2, 50, {
    message: 'имя должно быть не короче 2-х и не длиннее 50-ти символов',
  })
  @ApiProperty({
    example: 'user',
    description: 'Имя пользователя',
  })
  username: string;

  @ApiProperty({
    example: 'user@example.com',
    description: 'Электронная почта',
  })
  @IsEmail({}, { message: 'Неккоректный почтовый адрес' })
  email: string;

  @ApiProperty({
    example: 'user12345678',
    description: 'Пароль',
  })
  @IsString()
  @MinLength(8, { message: 'Пароль должен содержать не менее 8-х символов' })
  password: string;
}
