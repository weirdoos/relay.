import { Module } from '@nestjs/common';
import { CommentService } from './comment.service.js';
import { CommentController } from './comment.controller.js';
import { AccessGuard } from '../guards/access.guard.js';
import { JwtStrategy } from '../strategies/jwt.strategy.js';

@Module({
  controllers: [CommentController],
  providers: [CommentService, JwtStrategy, AccessGuard],
})
export class CommentModule {}
