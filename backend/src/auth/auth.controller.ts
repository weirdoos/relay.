import {
  Controller,
  Post,
  Body,
  Res,
  NotFoundException,
  UseGuards,
  Req,
  HttpCode,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { RefreshGuard } from '../guards/refresh.guard.js';
import { Throttle } from '@nestjs/throttler';
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
} from '@nestjs/swagger';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Throttle({
    default: {
      limit: 5,
      ttl: 60000,
    },
  })
  @Post('register')
  @HttpCode(201)
  @ApiOperation({ summary: 'Регистрация нового пользователя' })
  @ApiBody({ type: RegisterDto })
  @ApiCreatedResponse({
    description: 'Пользователь успешно зарегистрирован',
    schema: {
      example: {
        accessToken: 'eyJhbGciOiJIUzI1NiIs...',
      },
    },
  })
  @ApiBadRequestResponse({
    description: 'Некорректные данные регистрации',
  })
  @ApiConflictResponse({
    description: 'Пользователь с таким email или username уже существует',
  })
  async register(
    @Body() dto: RegisterDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    return this.authService.register(dto, res);
  }

  ///////////////////////////////////////////////////

  @Throttle({
    default: {
      limit: 3,
      ttl: 60000,
    },
  })
  @Post('login')
  @ApiOperation({ summary: 'Вход в аккаунт' })
  @ApiBody({ type: LoginDto })
  @ApiOkResponse({
    description: 'Успешный вход в аккаунт',
    schema: {
      example: {
        accessToken: 'eyJhbGciOiJIUzI1NiIs...',
      },
    },
  })
  @ApiBadRequestResponse({
    description: 'Некорректные данные входа',
  })
  @ApiConflictResponse({
    description: 'Пароль или почта не совпадают',
  })
  @HttpCode(200)
  login(@Body() dto: LoginDto, @Res({ passthrough: true }) res: Response) {
    return this.authService.login(dto, res);
  }

  //////////////////////////////////////////////////////

  @Post('logout')
  @ApiOperation({ summary: 'Выход из аккаунта' })
  @ApiOkResponse({
    description: 'Вы успешно вышли из аккаунта',
  })
  @UseGuards(RefreshGuard)
  async logout(@Res({ passthrough: true }) res: Response, @Req() req: Request) {
    if (!req.user) {
      throw new NotFoundException('Пользователь не найден');
    }
    return this.authService.logout(res, req);
  }

  /////////////////////////////////////////////////

  @Throttle({
    default: {
      limit: 100,
      ttl: 60000,
    },
  })
  @Post('refresh')
  @ApiCreatedResponse({
    description: 'Токены успешно обновлены',
    schema: {
      example: {
        accessToken: 'eyJhbGciOiJIUzI1NiIs... / рефреш добавлен в куки',
      },
    },
  })
  @ApiOperation({ summary: 'Обновление токенов' })
  @UseGuards(RefreshGuard)
  async refresh(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    return this.authService.refresh(req, res);
  }
}
