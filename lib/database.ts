import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

declare global {
  var cloudwisePrisma: PrismaClient | undefined;
}

export const prisma =
  process.env.DATABASE_URL
    ? global.cloudwisePrisma ?? new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) })
    : null;

if (process.env.NODE_ENV !== "production" && prisma) {
  global.cloudwisePrisma = prisma;
}
