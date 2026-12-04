import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsUrl, Length } from 'class-validator';

export class CreatePostDto {
  @IsString()
  @Length(1, 100)
  @ApiProperty({
    example: 'Сегодня я увидел собаку на улице...',
    description: 'Название поста / тема поста',
  })
  title: string;

  @IsString()
  @Length(1, 500)
  @ApiProperty({
    example: 'это было так круто и мне...',
    description: 'Основной текст / описание',
  })
  description: string;

  @IsString()
  @IsUrl()
  @ApiProperty({
    example: 'http://...',
    description: 'Ссылка на медиафайлы',
  })
  dataURL?: string;
}
