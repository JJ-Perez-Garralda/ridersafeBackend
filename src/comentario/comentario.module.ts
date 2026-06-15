import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ComentarioService } from './comentario.service';
import { ComentarioController } from './comentario.controller';
import { Comentario } from './entities/comentario.entity';
import { NotificacionModule } from '../notificacion/notificacion.module';
import { PublicacionModule } from '../publicacion/publicacion.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([Comentario]),
        NotificacionModule,
        PublicacionModule,
    ],
    controllers: [ComentarioController],
    providers: [ComentarioService],
    exports: [ComentarioService],
})
export class ComentarioModule {}
