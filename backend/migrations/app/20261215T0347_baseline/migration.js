#!/usr/bin/env -S node
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const contract_json_1 = __importDefault(require("../../snapshots/f753c90baea9e306b284e99c553969e32ffd0c96719341538bb054670b06551e/contract.json"));
const migration_1 = require("@prisma/orm-postgres/migration");
class M extends migration_1.Migration {
    endContractJson = contract_json_1.default;
    get operations() {
        return [
            this.createSchema({ schema: 'public' }),
            this.createTable({
                schema: 'public',
                table: 'Conversation',
                columns: [
                    (0, migration_1.col)('createdAt', 'timestamp(3)', {
                        notNull: true,
                        default: (0, migration_1.fn)((0, migration_1.sql) `now()`),
                        codecRef: { codecId: 'pg/timestamp-date@1', typeParams: { precision: 3 } },
                    }),
                    (0, migration_1.col)('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
                    (0, migration_1.col)('isDeleted', 'text', { default: (0, migration_1.lit)('0'), codecRef: { codecId: 'pg/text@1' } }),
                    (0, migration_1.col)('title', 'text', { codecRef: { codecId: 'pg/text@1' } }),
                    (0, migration_1.col)('updatedAt', 'timestamp(3)', {
                        codecRef: { codecId: 'pg/timestamp-date@1', typeParams: { precision: 3 } },
                    }),
                ],
                constraints: [(0, migration_1.primaryKey)(['id'])],
            }),
            this.createTable({
                schema: 'public',
                table: 'ConversationMember',
                columns: [
                    (0, migration_1.col)('conversationId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
                    (0, migration_1.col)('createdAt', 'timestamp(3)', {
                        notNull: true,
                        default: (0, migration_1.fn)((0, migration_1.sql) `now()`),
                        codecRef: { codecId: 'pg/timestamp-date@1', typeParams: { precision: 3 } },
                    }),
                    (0, migration_1.col)('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
                    (0, migration_1.col)('isDeleted', 'text', { default: (0, migration_1.lit)('0'), codecRef: { codecId: 'pg/text@1' } }),
                    (0, migration_1.col)('updatedAt', 'timestamp(3)', {
                        codecRef: { codecId: 'pg/timestamp-date@1', typeParams: { precision: 3 } },
                    }),
                    (0, migration_1.col)('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
                ],
                constraints: [(0, migration_1.primaryKey)(['id'])],
            }),
            this.createTable({
                schema: 'public',
                table: 'Message',
                columns: [
                    (0, migration_1.col)('content', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
                    (0, migration_1.col)('conversationId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
                    (0, migration_1.col)('createdAt', 'timestamp(3)', {
                        notNull: true,
                        default: (0, migration_1.fn)((0, migration_1.sql) `now()`),
                        codecRef: { codecId: 'pg/timestamp-date@1', typeParams: { precision: 3 } },
                    }),
                    (0, migration_1.col)('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
                    (0, migration_1.col)('isDeleted', 'text', { default: (0, migration_1.lit)('0'), codecRef: { codecId: 'pg/text@1' } }),
                    (0, migration_1.col)('senderId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
                    (0, migration_1.col)('updatedAt', 'timestamp(3)', {
                        codecRef: { codecId: 'pg/timestamp-date@1', typeParams: { precision: 3 } },
                    }),
                ],
                constraints: [(0, migration_1.primaryKey)(['id'])],
            }),
            this.createTable({
                schema: 'public',
                table: 'User',
                columns: [
                    (0, migration_1.col)('createdAt', 'timestamp(3)', {
                        notNull: true,
                        default: (0, migration_1.fn)((0, migration_1.sql) `now()`),
                        codecRef: { codecId: 'pg/timestamp-date@1', typeParams: { precision: 3 } },
                    }),
                    (0, migration_1.col)('displayName', 'text', { codecRef: { codecId: 'pg/text@1' } }),
                    (0, migration_1.col)('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
                    (0, migration_1.col)('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
                    (0, migration_1.col)('isDeleted', 'text', { default: (0, migration_1.lit)('0'), codecRef: { codecId: 'pg/text@1' } }),
                    (0, migration_1.col)('password', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
                    (0, migration_1.col)('refreshToken', 'text', { codecRef: { codecId: 'pg/text@1' } }),
                    (0, migration_1.col)('role', 'text', { default: (0, migration_1.lit)('user'), codecRef: { codecId: 'pg/text@1' } }),
                    (0, migration_1.col)('uniqueCode', 'text', { codecRef: { codecId: 'pg/text@1' } }),
                    (0, migration_1.col)('updatedAt', 'timestamp(3)', {
                        codecRef: { codecId: 'pg/timestamp-date@1', typeParams: { precision: 3 } },
                    }),
                    (0, migration_1.col)('username', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
                ],
                constraints: [(0, migration_1.primaryKey)(['id'])],
            }),
            this.createIndex({
                schema: 'public',
                table: 'User',
                index: 'User_email_key',
                columns: ['email'],
                extras: { unique: true },
            }),
            this.createIndex({
                schema: 'public',
                table: 'User',
                index: 'User_uniqueCode_key',
                columns: ['uniqueCode'],
                extras: { unique: true },
            }),
            this.createIndex({
                schema: 'public',
                table: 'User',
                index: 'User_username_key',
                columns: ['username'],
                extras: { unique: true },
            }),
            this.addForeignKey({
                schema: 'public',
                table: 'ConversationMember',
                foreignKey: {
                    name: 'ConversationMember_conversationId_fkey',
                    columns: ['conversationId'],
                    references: { schema: 'public', table: 'Conversation', columns: ['id'] },
                    onDelete: 'restrict',
                    onUpdate: 'cascade',
                },
            }),
            this.addForeignKey({
                schema: 'public',
                table: 'ConversationMember',
                foreignKey: {
                    name: 'ConversationMember_userId_fkey',
                    columns: ['userId'],
                    references: { schema: 'public', table: 'User', columns: ['id'] },
                    onDelete: 'restrict',
                    onUpdate: 'cascade',
                },
            }),
            this.addForeignKey({
                schema: 'public',
                table: 'Message',
                foreignKey: {
                    name: 'Message_conversationId_fkey',
                    columns: ['conversationId'],
                    references: { schema: 'public', table: 'Conversation', columns: ['id'] },
                    onDelete: 'restrict',
                    onUpdate: 'cascade',
                },
            }),
            this.addForeignKey({
                schema: 'public',
                table: 'Message',
                foreignKey: {
                    name: 'Message_senderId_fkey',
                    columns: ['senderId'],
                    references: { schema: 'public', table: 'User', columns: ['id'] },
                    onDelete: 'restrict',
                    onUpdate: 'cascade',
                },
            }),
        ];
    }
}
exports.default = M;
migration_1.MigrationCLI.run(import.meta.url, M);
//# sourceMappingURL=migration.js.map