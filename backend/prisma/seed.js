"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const prisma_service_1 = require("../src/prisma/prisma.service.js");
const bcrypt_1 = __importDefault(require("bcrypt"));
const prisma = new prisma_service_1.PrismaService();
async function main() {
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@mail.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
    const existingAdmin = await prisma.user.findFirst({
        where: { email: adminEmail },
    });
    if (existingAdmin) {
        console.log('Admin user already exists. Skipping seeding.');
        return;
    }
    const admin = await prisma.user.create({
        data: {
            email: adminEmail,
            password: await bcrypt_1.default.hash(adminPassword, 10),
            username: 'Admin',
            role: 'admin',
        },
    });
    console.log('Admin user created:', admin);
    await createSampleConversations(admin.id);
}
async function createSampleConversations(adminId) {
    const user1 = await prisma.user.create({
        data: {
            email: 'user1@mail.com',
            password: await bcrypt_1.default.hash('User123', 10),
            username: 'Sample User',
            role: 'user',
        },
    });
    const conv = await prisma.conversation.create({
        data: {
            members: {
                create: [{ userId: adminId }, { userId: user1.id }],
            },
        },
    });
    await prisma.message.create({
        data: {
            content: 'Hello! This is a sample conversation.',
            senderId: user1.id,
            conversationId: conv.id,
        },
    });
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map