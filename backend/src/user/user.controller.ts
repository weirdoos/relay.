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
import {
  ApiBadRequestResponse,
  ApiOkResponse,
  ApiOperation,
  ApiProperty,
} from '@nestjs/swagger';

@Controller('user')
@UseGuards(AccessGuard)
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly authService: AuthService,
  ) {}

  @Get('me')
  getMe(@Req() req: Request) {
    return this.userService.getMe(req.user!.userId);
  }

  @Get('profile/:id')
  getProfile(@Param('id') id: string) {
    return this.userService.getProfile(id);
  }

  @Patch('update/:id')
  @ApiOkResponse({
    description: 'Данные успешно обновлены',
    schema: {
      example: {
        id: '1hfewi-1298fh...',
        email: 'user@example.com',
        username: 'user',
        bio: 'bio',
        avatarUrl: 'url',
        created_At: 'date',
        updated_At: 'date',
      },
    },
  })
  @ApiOperation({ summary: 'Изменение данных пользователя' })
  @ApiBadRequestResponse({
    description: 'Некорректные данные для изменения данных пользователя',
  })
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
  @ApiOperation({ summary: 'Получение данных пользователя' })
  @ApiBadRequestResponse({
    description: 'Некорректные данные для получения данных пользователя',
  })
  @ApiOkResponse({
    description: 'Данные о пользователе',
    schema: {
      example: {
        id: '1hfewi-1298fh...',
        email: 'user@example.com',
        username: 'user',
        bio: 'bio',
        avatarUrl: 'url',
        created_At: 'date',
        updated_At: 'date',
      },
    },
  })
  findById(@Param('id') id: string) {
    return this.userService.findById(id);
  }

  @Delete('delete/:id')
  @HttpCode(200)
  @ApiOkResponse({
    description: 'Пользователь успешно удален',
  })
  @ApiOperation({ summary: 'удаление данных пользователя' })
  @ApiBadRequestResponse({
    description: 'Некорректные данные для удаления данных пользователя',
  })
  async remove(@Param('id') id: string, @Req() req: Request) {
    await this.userService.remove(id, req.user!.userId);
    return this.authService.logout(req.res!, req);
  }
}
