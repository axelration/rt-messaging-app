/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/require-await */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { db } from '../db';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { validate } from 'class-validator';
import generateUnique from '../common/utils/unique-code.util';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async register(dto: RegisterDto) {
    if (!dto || !dto.email || !dto.username || !dto.password) {
      throw new BadRequestException('Missing required fields');
    }

    // Validate input using class-validator (Prevent UnknownValue issues)
    const data = new RegisterDto();
    data.email = dto.email;
    data.username = dto.username;
    data.password = dto.password;

    await validate(data).then((errors) => {
      if (errors.length > 0) {
        console.log(errors);
        throw new BadRequestException(
          'Input validation failed: ' +
            errors
              .map((e) => Object.values(e.constraints || {}).join(', '))
              .join('; '),
        );
      }
    });

    const [existingEmail, existingUsername] = await Promise.all([
      db.orm.public.User.where({ email: dto.email }).first(),
      db.orm.public.User.where({ username: dto.username }).first(),
    ]);

    if (existingEmail || existingUsername) {
      throw new BadRequestException('User already exists');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const uniqueCode = await this.generateUniqueCode();

    const user = await db.orm.public.User.create({
      email: dto.email,
      username: dto.username,
      password: hashedPassword,
      uniqueCode,
    });

    const token = await this.generateToken(user.id, user.email);

    await this.storeRefreshToken(user.id, token.refreshToken);

    return { accessToken: token.accessToken, message: 'OK' };
  }

  // Create unique code for the user, ensuring it doesn't already exist in the database
  private async generateUniqueCode(): Promise<string> {
    let uniqueCode: string = generateUnique();
    let isUnique = false;

    while (!isUnique) {
      const existingCode = await db.orm.public.User.where({
        uniqueCode,
      }).first();

      if (!existingCode) {
        isUnique = true;
      } else {
        uniqueCode = generateUnique();
      }
    }

    return uniqueCode;
  }

  async login(dto: LoginDto) {
    if (!dto || !dto.email || !dto.password) {
      throw new BadRequestException('Missing required fields');
    }

    // Validate input using class-validator (Prevent UnknownValue issues)
    const data = new LoginDto();
    data.email = dto.email;
    data.password = dto.password;

    await validate(data).then((errors) => {
      if (errors.length > 0) {
        console.log(errors);
        throw new BadRequestException(
          'Input validation failed: ' +
            errors
              .map((e) => Object.values(e.constraints || {}).join(', '))
              .join('; '),
        );
      }
    });

    const user = await db.orm.public.User.where({ email: dto.email }).first();

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(dto.password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Generate JWT token and refresh token
    const token = await this.generateToken(user.id, user.email);

    // Store the refresh token in the database (hashed)
    await this.storeRefreshToken(user.id, token.refreshToken);

    return {
      accessToken: token.accessToken,
      refreshToken: token.refreshToken,
      message: 'OK',
    };
  }

  private async generateToken(userId: string, email: string) {
    const payload = { id: userId, email };

    const accessToken = this.jwtService.sign(payload, {
      expiresIn: '15m',
    });

    const refreshToken = this.jwtService.sign(payload, {
      expiresIn: '7d',
    });

    return { accessToken, refreshToken };
  }

  private async storeRefreshToken(userId: string, refreshToken: string) {
    const hashedToken = await bcrypt.hash(refreshToken, 10);

    await db.orm.public.User.where({ id: userId }).update({
      refreshToken: hashedToken,
      updatedAt: new Date(),
    });
  }

  async refresh(refreshToken: string) {
    try {
      const payload = this.jwtService.verify(refreshToken);

      const user = await db.orm.public.User.where({ id: payload.id }).first();

      if (!user || !user.refreshToken) {
        throw new UnauthorizedException('Invalid refresh token');
      }

      const isValid = await bcrypt.compare(refreshToken, user.refreshToken);

      if (!isValid) {
        throw new UnauthorizedException('Invalid refresh token');
      }

      const newToken = await this.generateToken(user.id, user.email);

      await this.storeRefreshToken(user.id, newToken.refreshToken);

      return { access_token: newToken.accessToken, message: 'OK' };
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Invalid refresh token';
      throw new UnauthorizedException(message || 'Invalid refresh token');
    }
  }

  async logout(userId: string) {
    await db.orm.public.User.where({ id: userId }).update({
      refreshToken: null,
      updatedAt: new Date(),
    });

    return { message: 'Logged out successfully' };
  }

  // Forgot password endpoint (for development only)
  async forgotPassword(email: string) {
    const user = await db.orm.public.User.where({ email }).first();

    let sendEmail = true;

    if (!user) {
      sendEmail = false; // Don't reveal if email exists
    }

    // In a real application, you would send an email with a reset link here
    if (sendEmail) {
      // Simulate sending email by logging to console
      console.log(`Sending password reset email to ${email}`);
    }

    return { message: `Password reset link has been sent to ${email}` };
  }

  // Password hashing utility (for testing purposes)
  async hashPassword(password: string) {
    return await bcrypt.hash(password, 10);
  }
}
