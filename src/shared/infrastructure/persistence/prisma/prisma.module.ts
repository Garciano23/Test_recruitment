import { Global, Module } from '@nestjs/common';
import { PrismaService } from '@modules/auth/infrastructure/persistence/prisma/prisma.service';

@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
