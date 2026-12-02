import { Injectable, NotFoundException } from '@nestjs/common';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { verify } from 'argon2';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async create(username: string, password: string, email: string) {
    const exist = await this.prisma.user.findUnique({ where: { email } });
    if (exist)
      throw new NotFoundException(
        'Пользователь с таким почтовым адресом уже существует',
      );
    const user = await this.prisma.user.create({
      data: {
        username: username,
        email: email,
        hashedPassword: password,
      },
    });
    return user;
  }

  findAll() {
    return this.prisma.user.findMany();
  }

  async findOneLogin(email: string, password: string) {
    const user = await await this.prisma.user.findUnique({
      where: { email },
    });
    if (!user) {
      throw new NotFoundException('Такого пользователя не существует');
    }

    return user;
  }

  update(id: string, dto: UpdateUserDto) {
    return this.prisma.user.update({
      where: { id },
      data: dto,
    });
  }

  remove(id: string) {
    return this.prisma.user.delete({ where: { id } });
  }
}
