DB Migration Flow instructions:

# After editing the prisma/schema.prisma

1. npx prisma contract emit
2. npx prisma migration plan --name <change>
3. npx prisma db migrate


Notes:
Prisma 6 & 7 Migrations NO LONGER WORK --> Changed to Prisma 8 Migrations using the above instructions.