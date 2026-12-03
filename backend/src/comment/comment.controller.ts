import {
  Body,
  Controller,
  Delete,
  Get,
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
  createComment(
    @Body() dto: CommentDto,
    @Req() req: Request,
    @Param('postId') postId: string,
  ) {
    return this.commentService.createComment(dto, req.user!.userId, postId);
  }

  @Patch('update/:commentId')
  updateComment(
    @Param('commentId') id: string,
    @Body() dto: CommentDto,
    @Req() req: Request,
  ) {
    return this.commentService.updateComment(id, dto, req.user!.userId);
  }

  @Get('by-post-id/:postId')
  findAllComments(@Param('postId') postId: string) {
    return this.commentService.findAllComments(postId);
  }

  @Delete('delete/:commentId')
  deleteComment(@Param('commentId') id: string, @Req() req: Request) {
    return this.commentService.deleteComment(id, req.user!.userId);
  }
}
