import { Injectable } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';

@Injectable()
export class AuthService {
  create(dto: RegisterDto) {
    return 'This action adds a new auth';
  }

  login(dto: LoginDto) {
    return `This action returns all auth`;
  }
}
