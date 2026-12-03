import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class LikeService {
  constructor(private readonly prisma: PrismaService) {}
  async togglePostLike(userId: string, postId: string) {
    const exist = await this.prisma.postLike.findUnique({
      where: { userId_postId: { userId: userId, postId: postId } },
    });
    const like = await this.prisma.postLike.create({
      data: {
        userId: userId,
        postId: postId,
      },
    });
    return like;
  }

  async toggleCommentLike(userId: string, commentId: string) {
    const like = await this.prisma.commentLike.create({
      data: {
        userId: userId,
        commentId: commentId,
      },
    });
    return like;
  }
}
