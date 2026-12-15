import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { JwtGlobalModule } from '../auth/jwt-global.module';
import { ConfigModule } from '@nestjs/config/dist/config.module';
import { JwtStrategy } from '../auth/jwt.strategy/jwt.strategy';

@Module({
  imports: [ConfigModule, JwtGlobalModule],
  controllers: [UserController],
  providers: [UserService, JwtStrategy],
  exports: [UserService],
})
export class UserModule {}
