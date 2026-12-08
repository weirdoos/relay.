import { Module } from '@nestjs/common';
import { UserService } from './user.service.js';
import { UserController } from './user.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from '../strategies/jwt.strategy.js';
import { AccessGuard } from '../guards/access.guard.js';
import { AuthService } from '../auth/auth.service.js';
import { PostModule } from '../post/post.module.js';

@Module({
  imports: [PrismaModule, JwtModule.register({}), PostModule],
  controllers: [UserController],
  providers: [UserService, JwtStrategy, AccessGuard, AuthService],
  exports: [UserService],
})
export class UserModule {}
