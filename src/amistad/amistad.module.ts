import { Module } from '@nestjs/common';
import { AmistadService } from './amistad.service';
import { AmistadController } from './amistad.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Amistad } from './entities/amistad.entity';
import { NotificacionModule } from '../notificacion/notificacion.module';
import { UserModule } from '../user/user.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Amistad]),
    NotificacionModule,
    UserModule,
  ],
  controllers: [AmistadController],
  providers: [AmistadService],
})
export class AmistadModule {}
