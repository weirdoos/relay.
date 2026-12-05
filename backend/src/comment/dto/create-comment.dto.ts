import { ApiProperty } from '@nestjs/swagger';
import { IsString, Length } from 'class-validator';

export class CommentDto {
  @IsString()
  @Length(1, 500)
  @ApiProperty({
    description: 'Текст комментария',
    example: 'отличный пост!',
  })
  text: string;
}
