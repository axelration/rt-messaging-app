import { Module } from '@nestjs/common';
import { ChatService } from './chat.service';
import { ChatController } from './chat.controller';
import { ConfigModule } from '@nestjs/config';
import { JwtGlobalModule } from '../auth/jwt-global.module';
import { JwtStrategy } from '../auth/jwt.strategy/jwt.strategy';
import { ChatGateway } from './chat.gateway';

@Module({
  imports: [ConfigModule, JwtGlobalModule],
  providers: [ChatService, JwtStrategy, ChatGateway],
  controllers: [ChatController],
  exports: [ChatService, ChatGateway],
})
export class ChatModule {}
