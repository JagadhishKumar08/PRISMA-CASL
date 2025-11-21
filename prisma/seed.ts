import { PrismaClient, Role } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.user.create({
    data: { email: 'admin@test.com', password: 'adminpass', role: Role.ADMIN },
  });

  await prisma.user.create({
    data: { email: 'user@test.com', password: 'userpass', role: Role.USER },
  });
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());
