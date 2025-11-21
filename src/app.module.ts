import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaService } from './prisma-service';
import { usersModule } from './Users/users.module';
import { caslModule } from './casl/casl.Module';

@Module({
  imports: [usersModule, caslModule],
  controllers: [AppController],
  providers: [AppService,PrismaService],
  exports:[PrismaService]
})
export class AppModule {}
