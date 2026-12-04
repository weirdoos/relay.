import { PartialType } from '@nestjs/mapped-types';
import { CreatePostDto } from './create-post.dto.js';
import { IsOptional, IsString, IsUrl, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdatePostDto extends PartialType(CreatePostDto) {
  @IsOptional()
  @IsString()
  @Length(1, 100)
  @ApiProperty({
    example: 'Сегодня я увидел собаку на улице...',
    description: 'Название поста / тема поста',
  })
  title?: string;

  @IsOptional()
  @IsString()
  @Length(1, 500)
  @ApiProperty({
    example: 'это было так круто и мне...',
    description: 'Основной текст / описание',
  })
  description?: string;

  @IsOptional()
  @IsUrl()
  @IsString()
  @ApiProperty({
    example: 'http://...',
    description: 'Ссылка на медиафайлы',
  })
  dataURL?: string;
}
