import {
  Controller,
  Post,
  Param,
  UseGuards,
  Req,
  HttpCode,
} from '@nestjs/common';
import { LikeService } from './like.service.js';
import { AccessGuard } from '../guards/access.guard.js';
import type { Request } from 'express';
import { ApiOperation } from '@nestjs/swagger';

@Controller('like')
@UseGuards(AccessGuard)
export class LikeController {
  constructor(private readonly likeService: LikeService) {}

  @Post('post-like/:postId')
  @HttpCode(200)
  @ApiOperation({ summary: 'Лайк на пост' })
  togglePostLike(@Req() req: Request, @Param('postId') postId: string) {
    return this.likeService.togglePostLike(req.user!.userId, postId);
  }

  @Post('comment-like/:commentId')
  @HttpCode(200)
  @ApiOperation({ summary: 'Лайк на комментарий' })
  toggleCommentLike(
    @Req() req: Request,
    @Param('commentId') commentId: string,
  ) {
    return this.likeService.toggleCommentLike(req.user!.userId, commentId);
  }
}
