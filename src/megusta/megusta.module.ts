import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MegustaService } from './megusta.service';
import { MegustaController } from './megusta.controller';
import { Megusta } from './entities/megusta.entity';
import { NotificacionModule } from '../notificacion/notificacion.module';
import { PublicacionModule } from '../publicacion/publicacion.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([Megusta]),
        NotificacionModule,
        PublicacionModule,
    ],
    controllers: [MegustaController],
    providers: [MegustaService],
    exports: [MegustaService],
})
export class MegustaModule {}
