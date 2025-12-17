// prisma/prisma.config.ts
export default {
  datasourceUrl: process.env.DATABASE_URL || 'postgresql://auth_user:senha123@localhost:5432/auth_system?schema=public',
  migrations: {
    provider: 'postgresql',
    output: './prisma/migrations',
  },
};