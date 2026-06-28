import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  try {
    console.log("Confirming admin email...");
    // Update the auth.users table directly bypassing RLS
    await prisma.$executeRawUnsafe(`UPDATE auth.users SET email_confirmed_at = NOW() WHERE email = 'adminestate07@gmail.com';`);
    console.log("Admin email successfully confirmed!");
  } catch (error) {
    console.error("Error confirming email:", error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
