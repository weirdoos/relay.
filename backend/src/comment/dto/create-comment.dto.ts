import { IsString, Length } from 'class-validator';

export class CommentDto {
  @IsString()
  @Length(1, 500)
  text: string;
}
