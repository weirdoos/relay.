import { Module } from '@nestjs/common';
import { PostService } from './post.service.js';
import { PostController } from './post.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { AccessStrategy } from '../strategies/access.strategy.js';
import { AccessGuard } from '../guards/access.guard.js';

@Module({
  imports: [PrismaModule],
  controllers: [PostController],
  providers: [PostService, AccessStrategy, AccessGuard],
  exports: [PostService],
})
export class PostModule {}
