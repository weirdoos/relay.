import { Injectable, UnauthorizedException } from '@nestjs/common';
import { CommentDto } from './dto/create-comment.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class CommentService {
  constructor(private readonly prisma: PrismaService) {}
  async createComment(dto: CommentDto, userId: string, postId: string) {
    console.log(
      'Creating comment:',
      dto,
      'User ID:',
      userId,
      'Post ID:',
      postId,
    );
    const comment = await this.prisma.comment.create({
      data: {
        text: dto.text,
        authorId: userId,
        postId: postId,
      },
    });
    return comment;
  }

  async updateComment(commentId: string, dto: CommentDto, userId: string) {
    const comment = await this.prisma.comment.findUnique({
      where: { id: commentId },
    });

    if (!comment || comment.authorId !== userId) {
      throw new UnauthorizedException(
        'Комментарий не найден или доступ запрещен',
      );
    }

    return await this.prisma.comment.update({
      where: { id: commentId },
      data: { text: dto.text },
    });
  }

  async findAllComments(postId: string) {
    return await this.prisma.comment.findMany({
      where: { postId },
      include: {
        author: { select: { username: true, id: true, avatarUrl: true } },
        likes: true,
        _count: { select: { likes: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async deleteComment(commentId: string, userId: string) {
    const comment = await this.prisma.comment.findUnique({
      where: { id: commentId },
    });

    if (!comment || comment.authorId !== userId) {
      throw new UnauthorizedException('Comment not found or unauthorized');
    }

    return await this.prisma.comment.delete({
      where: { id: commentId },
    });
  }
}
