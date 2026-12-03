import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
} from '@nestjs/common';
import { LikeService } from './like.service.js';
import { AccessGuard } from '../guards/access.guard.js';
import type { Request } from 'express';

@Controller('like')
@UseGuards(AccessGuard)
export class LikeController {
  constructor(private readonly likeService: LikeService) {}

  @Post('post-like/:postId')
  togglePostLike(@Req() req: Request, @Param('postId') postId: string) {
    return this.likeService.togglePostLike(req.user!.userId, postId);
  }

  @Post('comment-like/:commentId')
  toggleCommentLike(
    @Req() req: Request,
    @Param('commentId') commentId: string,
  ) {
    return this.likeService.toggleCommentLike(req.user!.userId, commentId);
  }
}
