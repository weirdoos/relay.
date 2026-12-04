import {
  Controller,
  Get,
  Body,
  Patch,
  Param,
  Delete,
  Req,
  UseGuards,
  HttpCode,
} from '@nestjs/common';
import { UserService } from './user.service.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { Request } from 'express';
import { AccessGuard } from '../guards/access.guard.js';
import { AuthService } from '../auth/auth.service.js';

@Controller('user')
@UseGuards(AccessGuard)
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly authService: AuthService,
    private readonly prisma: PrismaService,
  ) {}

  @Patch('update/:id')
  @HttpCode(200)
  update(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
    @Req() req: Request,
  ) {
    return this.userService.update(id, updateUserDto, req.user!.userId);
  }

  @Get('by-id/:id')
  @HttpCode(200)
  findById(@Param('id') id: string) {
    return this.userService.findById(id);
  }

  @Delete('delete/:id')
  @HttpCode(200)
  async remove(@Param('id') id: string, @Req() req: Request) {
    await this.userService.remove(id, req.user!.userId);
    return this.authService.logout(req.res!, req);
  }
}
