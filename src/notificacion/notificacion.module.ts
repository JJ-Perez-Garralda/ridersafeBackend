import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotificacionService } from './notificacion.service';
import { NotificacionController } from './notificacion.controller';
import { Notificacion } from './entities/notificacion.entity';
import { Moto } from '../moto/entities/moto.entity';
import { Seguro } from '../seguro/entities/seguro.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Notificacion, Moto, Seguro])],
  controllers: [NotificacionController],
  providers: [NotificacionService],
  exports: [NotificacionService],
})
export class NotificacionModule { }
