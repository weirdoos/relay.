import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { PostService } from '../post/post.service.js';

@Injectable()
export class UserService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly postService: PostService,
  ) {}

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

  async getProfile(id: string) {
    const user = await this.prisma.user.findUnique({
      where: {
        id,
      },
    });
    if (!user) throw new NotFoundException('Такого пользователя не существует');
    const { hashedPassword, refreshToken, ...profile } = user;

    const posts = await this.postService.findAll(id);

    return { profile, posts };
  }

  findAll() {
    return this.prisma.user.findMany();
  }

  async findByEmail(email: string, password: string) {
    const user = await await this.prisma.user.findUnique({
      where: { email },
    });
    if (!user) {
      throw new NotFoundException('Такого пользователя не существует');
    }

    return user;
  }

  async findById(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) {
      throw new NotFoundException('Такого пользователя не существует');
    }

    const { hashedPassword, refreshToken, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  async update(id: string, dto: UpdateUserDto, userId: string) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('Пользователь не найден');
    }

    if (user.id !== userId) {
      throw new UnauthorizedException(
        'Вы не можете редактировать чужой профиль',
      );
    }

    const updatedUser = await this.prisma.user.update({
      where: { id },
      data: dto,
    });
    const { hashedPassword, refreshToken, ...userWithoutPassword } =
      updatedUser;
    return userWithoutPassword;
  }

  async remove(id: string, userId: string) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('Пользователь не найден');
    }

    if (user.id !== userId) {
      throw new UnauthorizedException('Вы не можете удалить чужой профиль');
    }
    await this.prisma.user.delete({ where: { id } });
    return { message: 'Пользователь успешно удален' };
  }

  async getMe(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: {
        id: userId,
      },
    });
    if (!user) throw new NotFoundException('Такого пользователя не существует');

    const { hashedPassword, refreshToken, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
}
