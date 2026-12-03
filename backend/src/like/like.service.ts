import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class LikeService {
  constructor(private readonly prisma: PrismaService) {}
  async togglePostLike(userId: string, postId: string) {
    const exist = await this.prisma.postLike.findUnique({
      where: { userId_postId: { userId: userId, postId: postId } },
    });
    if (exist) {
      await this.prisma.postLike.delete({
        where: { userId_postId: { userId, postId } },
      });
      return false;
    }
    await this.prisma.postLike.create({
      data: {
        userId,
        postId,
      },
    });
    return true;
  }

  async toggleCommentLike(userId: string, commentId: string) {
    const exist = await this.prisma.commentLike.findUnique({
      where: { userId_commentId: { userId, commentId } },
    });
    if (exist) {
      await this.prisma.commentLike.delete({
        where: { userId_commentId: { userId, commentId } },
      });
      return false;
    }
    await this.prisma.commentLike.create({
      data: {
        userId,
        commentId,
      },
    });
    return true;
  }
}
