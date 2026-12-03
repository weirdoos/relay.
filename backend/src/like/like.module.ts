import { Module } from '@nestjs/common';
import { LikeService } from './like.service.js';
import { LikeController } from './like.controller.js';
import { JwtStrategy } from '../strategies/jwt.strategy.js';
import { AccessGuard } from '../guards/access.guard.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  controllers: [LikeController],
  providers: [LikeService, JwtStrategy, AccessGuard, PrismaModule],
})
export class LikeModule {}
