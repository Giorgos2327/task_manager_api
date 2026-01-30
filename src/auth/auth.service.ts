import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { UsersService } from '../users/users.service'; // ✅ THIS IS CORRECT
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

/**
 * AuthService
 * ===========
 * Contains all authentication business logic:
 *  - user registration
 *  - login verification
 *  - JWT creation
 */
@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  /**
   * Registers a new user.
   * - Hashes password using bcrypt
   * - Persists user
   * - Returns JWT access token
   */
    async register(dto: RegisterDto) {
    // Normalize email to avoid duplicates like Test@Email.com vs test@email.com
    const email = dto.email.trim().toLowerCase();

    // ✅ Best practice: check first and return a proper HTTP error (409)
    const existing = await this.usersService.findByEmail(email);
    if (existing) {
      throw new ConflictException('Email already registered');
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);

    const user = await this.usersService.create({
      fullName: dto.fullName.trim(),
      email,
      passwordHash,
    });

    return this.issueToken(user.id, user.email, user.role);
  }


  /**
   * Logs in an existing user.
   * - Verifies credentials
   * - Returns JWT
   */
  async login(dto: LoginDto) {
    const user = await this.usersService.findByEmail(dto.email.trim().toLowerCase());


    if (!user || !(await bcrypt.compare(dto.password, user.passwordHash))) {
      throw new UnauthorizedException('Invalid email or password');
    }

    return this.issueToken(user.id, user.email, user.role);
  }

  /**
   * Centralized JWT issuing logic.
   */
  private issueToken(userId: string, email: string, role: string) {
    return {
      accessToken: this.jwtService.sign({
        sub: userId,
        email,
        role,
      }),
    };
  }
}
