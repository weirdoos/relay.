import { Injectable, NotFoundException } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { hash, verify } from 'argon2';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service.js';
import { UserService } from '../user/user.service.js';
import type { Request, Response } from 'express';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  async register(dto: RegisterDto, res: Response) {
    const hashedPassword: string = await hash(dto.password);
    const user = await this.userService.create(
      dto.username,
      hashedPassword,
      dto.email,
    );

    if (!user) {
      throw new NotFoundException('Ошибка при создании пользователя');
    }

    const { accessToken, refreshToken } = await this.generateTokens(user.id);

    await this.setRefreshTokenCookie(user.id, refreshToken);
    await this.setCookie(res, refreshToken);

    return { accessToken };
  }

  async login(dto: LoginDto, res: Response) {
    const user = await this.userService.findByEmail(dto.email, dto.password);

    const verification = await verify(user.hashedPassword, dto.password).catch(
      () => {
        throw new NotFoundException('Ошибка в почте или пароле');
      },
    );

    const { accessToken, refreshToken } = await this.generateTokens(user.id);
    await this.setRefreshTokenCookie(user.id, refreshToken);
    await this.setCookie(res, refreshToken);

    return { accessToken };
  }

  async logout(res: Response, req: Request) {
    res.clearCookie('refreshToken');

    await this.prisma.user.update({
      where: {
        id: req.user?.userId,
      },
      data: {
        refreshToken: null,
      },
    });

    return true;
  }

  async refresh(req: Request, res: Response) {
    const id = req.user?.userId;

    if (!id) {
      throw new NotFoundException('Пользователь не найден');
    }

    const { accessToken, refreshToken } = await this.generateTokens(id);
    await this.setRefreshTokenCookie(id, refreshToken);
    await this.setCookie(res, refreshToken);

    return { accessToken };
  }

  async generateTokens(userId: string) {
    const payload = {
      sub: userId,
    };

    const accessToken = await this.jwt.signAsync(payload, {
      secret: process.env.JWT_ACCESS_SECRET,
      expiresIn: '15m',
    });

    const refreshToken = await this.jwt.signAsync(payload, {
      secret: process.env.JWT_REFRESH_SECRET,
      expiresIn: '30d',
    });

    return {
      accessToken,
      refreshToken,
    };
  }

  async setRefreshTokenCookie(id: string, refreshToken: string) {
    const hashedRefreshToken = await hash(refreshToken);
    await this.prisma.user.update({
      where: {
        id,
      },
      data: {
        refreshToken: hashedRefreshToken,
      },
    });

    return true;
  }

  async updateRefresToken(userId: string, refreshToken: string) {
    const hashedRefreshToken = await hash(refreshToken);
    await this.prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        refreshToken: hashedRefreshToken,
      },
    });
  }

  async setCookie(res: Response, refreshToken: string) {
    await res.cookie('refreshToken', refreshToken, {
      sameSite: 'lax',
      path: '/',
      httpOnly: true,
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });
  }
}
