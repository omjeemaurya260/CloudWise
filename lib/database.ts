import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

declare global {
  var cloudwisePrisma: PrismaClient | undefined;
}

const databaseUrl = process.env.DATABASE_URL;
const prismaClient = databaseUrl
  ? new PrismaClient({ adapter: new PrismaPg({ connectionString: databaseUrl }) })
  : null;

export const prisma = global.cloudwisePrisma ?? prismaClient;

if (process.env.NODE_ENV !== "production" && prisma) {
  global.cloudwisePrisma = prisma;
}
