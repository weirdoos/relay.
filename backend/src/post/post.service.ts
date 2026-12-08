import { Injectable } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto.js';
import { UpdatePostDto } from './dto/update-post.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PostService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createPostDto: CreatePostDto, userId: string) {
    const post = await this.prisma.post.create({
      data: {
        title: createPostDto.title,
        description: createPostDto.description,
        dataUrl: createPostDto.dataURL,
        authorId: userId,
      },
    });
    return post;
  }

  async findAll(userId: string) {
    return await this.prisma.post.findMany({
      where: { authorId: userId },
      include: {
        author: {
          select: {
            username: true,
            email: true,
            avatarUrl: true,
          },
        },
        comments: {
          include: {
            author: {
              select: { username: true, email: true, avatarUrl: true },
            },
          },
        },
        _count: { select: { comments: true, likes: true } },
      },
    });
  }

  async findOne(id: string) {
    return await this.prisma.post.findUnique({
      where: { id },
      include: {
        author: {
          select: {
            username: true,
            email: true,
            avatarUrl: true,
          },
        },
        comments: {
          include: {
            author: {
              select: { username: true },
            },
          },
        },
        _count: { select: { comments: true, likes: true } },
      },
    });
  }

  async update(id: string, updatePostDto: UpdatePostDto, userId: string) {
    const post = await this.prisma.post.findUnique({ where: { id } });
    if (!post || post.authorId !== userId) {
      throw new Error('Post not found or unauthorized');
    }

    return await this.prisma.post.update({
      where: { id },
      data: updatePostDto,
    });
  }

  async remove(id: string, userId: string) {
    const post = await this.prisma.post.findUnique({ where: { id } });
    if (!post || post.authorId !== userId) {
      throw new Error('Post not found or unauthorized');
    }
    return await this.prisma.post.delete({ where: { id } });
  }
}
