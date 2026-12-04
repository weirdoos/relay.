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

@Controller('comment')
@UseGuards(AccessGuard)
export class CommentController {
  constructor(private readonly commentService: CommentService) {}

  @Post('create/:postId')
  @HttpCode(201)
  createComment(
    @Body() dto: CommentDto,
    @Req() req: Request,
    @Param('postId') postId: string,
  ) {
    return this.commentService.createComment(dto, req.user!.userId, postId);
  }

  @Patch('update/:commentId')
  @HttpCode(200)
  updateComment(
    @Param('commentId') id: string,
    @Body() dto: CommentDto,
    @Req() req: Request,
  ) {
    return this.commentService.updateComment(id, dto, req.user!.userId);
  }

  @Get('by-post-id/:postId')
  @HttpCode(200)
  findAllComments(@Param('postId') postId: string) {
    return this.commentService.findAllComments(postId);
  }

  @Delete('delete/:commentId')
  @HttpCode(200)
  deleteComment(@Param('commentId') id: string, @Req() req: Request) {
    return this.commentService.deleteComment(id, req.user!.userId);
  }
}
