import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { CommentService } from './comment.service.js';
import { AccessGuard } from '../guards/access.guard.js';
import { CommentDto } from './dto/create-comment.dto.js';
import type { Request } from 'express';
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOperation,
} from '@nestjs/swagger';

@Controller('comment')
@UseGuards(AccessGuard)
export class CommentController {
  constructor(private readonly commentService: CommentService) {}

  @Post('create/:postId')
  @HttpCode(201)
  @ApiOperation({ summary: 'Создание комментария' })
  @ApiBody({ type: CommentDto })
  @ApiCreatedResponse({
    description: 'Успешное создание комментария',
    schema: {
      example: {
        text: 'Отличный пост!',
      },
    },
  })
  @ApiBadRequestResponse({
    description: 'Некорректные данные для создания комментария',
  })
  createComment(
    @Body() dto: CommentDto,
    @Req() req: Request,
    @Param('postId') postId: string,
  ) {
    return this.commentService.createComment(dto, req.user!.userId, postId);
  }

  @Patch('update/:commentId')
  @HttpCode(200)
  @ApiOperation({ summary: 'изменение комментария' })
  @ApiBody({ type: CommentDto })
  @ApiCreatedResponse({
    description: 'Успешное изменение комментария',
    schema: {
      example: {
        text: 'Отличный пост!',
      },
    },
  })
  @ApiBadRequestResponse({
    description: 'Некорректные данные для изменения комментария',
  })
  updateComment(
    @Param('commentId') id: string,
    @Body() dto: CommentDto,
    @Req() req: Request,
  ) {
    return this.commentService.updateComment(id, dto, req.user!.userId);
  }

  @Get('by-post-id/:postId')
  @HttpCode(200)
  @ApiOperation({ summary: 'Получение комментария' })
  @ApiCreatedResponse({
    description: 'Успешное получение комментария',
    schema: {
      example: [{ text: 'Отличный пост!' }, { text: 'Очень красиво!' }],
    },
  })
  @ApiBadRequestResponse({
    description: 'Некорректные данные для получения комментария',
  })
  @ApiNotFoundResponse({
    description:
      'Такого комментария или поста с таким комментарием не существует',
  })
  findAllComments(@Param('postId') postId: string) {
    return this.commentService.findAllComments(postId);
  }

  @Delete('delete/:commentId')
  @ApiOperation({ summary: 'Удаление комментария' })
  @ApiBody({ type: CommentDto })
  @ApiCreatedResponse({
    description: 'Успешное удаление комментария',
  })
  @ApiBadRequestResponse({
    description: 'Некорректные данные для удаления комментария',
  })
  @HttpCode(200)
  deleteComment(@Param('commentId') id: string, @Req() req: Request) {
    return this.commentService.deleteComment(id, req.user!.userId);
  }
}
