/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt/dist/jwt.service';
import { db } from '../db';
import { and } from '@prisma/orm-postgres/orm-client';

@Injectable()
export class ChatService {
  constructor(private jwtService: JwtService) {}

  async createConversation(creatorId: string, participantIds: string[]) {
    // Response format
    const response: { code: number; data: any; message: string } = {
      code: 201,
      data: null,
      message: '',
    };

    try {
      // Remove duplicate participant IDs
      const uniqueIds = [...new Set(participantIds)];

      // Add creator to the list if not already included
      if (!uniqueIds.includes(creatorId)) {
        uniqueIds.push(creatorId);
      }

      // Validate user existence and not soft deleted
      const users = await db.orm.public.User.where({ isDeleted: '0' })
        .where((user) => user.id.in(uniqueIds))
        .all();

      // Check if all participant IDs are valid
      if (users.length !== uniqueIds.length) {
        response.code = 400;
        response.message = 'One or more members do not exist or are deleted';
        return response;
      }

      // Create the conversation
      await db.transaction(async (tx) => {
        // Check if a conversation with the same members already exists
        const existingConversation = await tx.orm.public.Conversation
          // eslint-disable-next-line prettier/prettier
          .where({ isDeleted: '0' })
          .where((c) =>
            // eslint-disable-next-line prettier/prettier
            c.members.every((m) => and(m.userId.in(uniqueIds), m.isDeleted.eq("0")))
          )
          .first();

        // If an existing conversation is found, return it
        if (existingConversation) {
          response.code = 200;
          response.data = existingConversation;
          response.message = 'Conversation already exists';
          return;
        }

        // Create a new conversation with the specified members
        const newConversation = await tx.orm.public.Conversation.create({
          members: (m) => m.create(uniqueIds.map((id) => ({ userId: id }))),
        });

        response.code = 201;
        response.data = newConversation;
        response.message = 'Conversation created successfully';
        return;
      });
    } catch (error) {
      response.code = 500;
      response.message =
        'Error creating conversation: ' +
        (error instanceof Error ? error.message : String(error));
    }

    return response;
  }

  async getUserConversations(userId: string) {
    const response: { code: number; data: any; message: string } = {
      code: 200,
      data: [],
      message: 'OK',
    };

    try {
      const conversations = await db.orm.public.Conversation.where({
        isDeleted: '0',
      })
        .where((c) =>
          c.members.some((m) => and(m.userId.eq(userId), m.isDeleted.eq('0'))),
        )
        .include('members', (member) =>
          member
            .where({ isDeleted: '0' })
            .include('user', (user) => user.select('id', 'email')),
        )
        .include('messages', (msg) =>
          msg
            .where({ isDeleted: '0' })
            .orderBy((m) => m.createdAt.desc())
            .limit(1),
        )
        .all();

      // Sort conversations by the timestamp of the latest message
      const sortedConversations = conversations.sort((a, b) => {
        const aLastMessageTime = a.messages[0]?.createdAt.getTime() || 0;
        const bLastMessageTime = b.messages[0]?.createdAt.getTime() || 0;
        return bLastMessageTime - aLastMessageTime;
      });

      response.data = sortedConversations.map((conv) => ({
        id: conv.id,
        participants: conv.members.map((m) => m.user),
        lastMessage: conv.messages[0] || null,
      }));
    } catch (error) {
      response.code = 500;
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      response.message = 'Error retrieving conversations: ' + errorMessage;
      return response;
    }

    return response;
  }

  async sendMessage(senderId: string, conversationId: string, content: string) {
    const response: { code: number; data: any; message: string } = {
      code: 201,
      data: null,
      message: 'Message is created successfully',
    };

    try {
      // Check if the conversation exists and the sender is a member
      const membership = await db.orm.public.ConversationMember.where({
        userId: senderId,
        conversationId,
        isDeleted: '0',
      }).first();

      if (!membership) {
        response.code = 403;
        response.message = 'You are not a member of this conversation';
        return response;
      }

      // Check if the conversation is not deleted
      const conversation = await db.orm.public.Conversation.where({
        id: conversationId,
      })
        .select('isDeleted')
        .first();

      if (conversation?.isDeleted === '1') {
        response.code = 403;
        response.message = 'This conversation has been deleted';
        return response;
      }

      // Filter the content for SQL Injection and XSS attacks
      const sanitizedContent = content
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/'/g, '&#39;')
        .replace(/"/g, '&quot;');

      // Create the message
      const message = await db.orm.public.Message.create({
        conversationId,
        senderId,
        content: sanitizedContent,
      });
    } catch (error) {
      response.code = 500;
      response.message =
        'Error sending message: ' +
        (error instanceof Error ? error.message : String(error));
    }

    return response;
  }

  async getMessages(
    userId: string,
    conversationId: string,
    limit: number = 20,
    offset: number = 0,
    cursor?: string,
  ) {
    const response: {
      code: number;
      data: any;
      message: string;
      nextCursor: any;
    } = {
      code: 200,
      data: [],
      message: 'OK',
      nextCursor: null,
    };

    try {
      // Check if the user is a member of the conversation
      const membership = await db.orm.public.ConversationMember.where({
        userId,
        conversationId,
        isDeleted: '0',
      }).first();

      if (!membership) {
        response.code = 403;
        response.message = 'You are not a member of this conversation';
        return response;
      }

      // Check if the conversation is not deleted
      const conversation = await db.orm.public.Conversation.where({
        id: conversationId,
      })
        .select('isDeleted')
        .first();

      if (conversation?.isDeleted === '1') {
        response.code = 403;
        response.message = 'This conversation has been deleted';
        return response;
      }

      // limit maximum to 50
      limit = Math.min(limit, 50);

      // Retrieve messages for the conversation
      let messagesQuery = db.orm.public.Message.where({
        conversationId,
        isDeleted: '0',
      })
        .include('sender', (sender) => sender.select('id', 'email'))
        .orderBy((message) => message.createdAt.desc())
        .limit(limit);

      if (cursor) {
        messagesQuery = messagesQuery.where((message) => message.id.lt(cursor));
      } else {
        messagesQuery = messagesQuery.offset(offset);
      }

      const messages = await messagesQuery.all();

      const ordered = messages.reverse(); // Reverse to return messages in ascending order (oldest first)
      const nextCursor =
        messages.length === limit ? messages[messages.length - 1].id : null;

      response.data = ordered;
      response.nextCursor = nextCursor;
    } catch (error) {
      response.code = 500;
      response.message =
        'Error retrieving messages: ' +
        (error instanceof Error ? error.message : String(error));
    }

    return response;
  }
}
