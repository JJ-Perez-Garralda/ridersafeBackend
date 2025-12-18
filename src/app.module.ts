import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { MotoModule } from './moto/moto.module';

@Module({
  imports: [UserModule, MotoModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
