import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Req,
  UseGuards,
  HttpCode,
} from '@nestjs/common';
import { PostService } from './post.service.js';
import { CreatePostDto } from './dto/create-post.dto.js';
import { UpdatePostDto } from './dto/update-post.dto.js';
import type { Request } from 'express';
import { AccessGuard } from '../guards/access.guard.js';
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiOperation,
} from '@nestjs/swagger';

@Controller('post')
@UseGuards(AccessGuard)
export class PostController {
  constructor(private readonly postService: PostService) {}

  @Post('create')
  @HttpCode(201)
  @ApiOperation({ summary: 'Создание нового поста' })
  @ApiCreatedResponse({
    description: 'Пост успешно создан',
  })
  @ApiBadRequestResponse({
    description: 'Некорректные данные для создания поста',
  })
  create(@Body() createPostDto: CreatePostDto, @Req() req: Request) {
    return this.postService.create(createPostDto, req.user!.userId);
  }

  @Get('all-by-id/:id')
  @HttpCode(200)
  findAll(@Param('id') id: string) {
    return this.postService.findAll(id);
  }

  @Get('one-by-id/:postid')
  @HttpCode(200)
  findOne(@Param('postid') postId: string) {
    return this.postService.findOne(postId);
  }

  @Patch('patch/:id')
  @HttpCode(200)
  update(
    @Param('id') id: string,
    @Body() updatePostDto: UpdatePostDto,
    @Req() req: Request,
  ) {
    return this.postService.update(id, updatePostDto, req.user!.userId);
  }

  @Delete('delete')
  @HttpCode(200)
  remove(@Param('id') id: string, @Req() req: Request) {
    return this.postService.remove(id, req.user!.userId);
  }
}
