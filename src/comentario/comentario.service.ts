import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Comentario } from './entities/comentario.entity';
import { CreateComentarioDto } from './dto/create-comentario.dto';
import { NotificacionService } from '../notificacion/notificacion.service';
import { PublicacionService } from '../publicacion/publicacion.service';

@Injectable()
export class ComentarioService {
    constructor(
        @InjectRepository(Comentario)
        private comentarioRepository: Repository<Comentario>,
        private notificacionService: NotificacionService,
        private publicacionService: PublicacionService,
    ) { }

    async create(createComentarioDto: CreateComentarioDto): Promise<Comentario> {
        const nuevo = this.comentarioRepository.create(createComentarioDto);
        const saved = await this.comentarioRepository.save(nuevo);

        // Trigger notification
        try {
            const pub = await this.publicacionService.findOne(createComentarioDto.idPublicacion);
            const userWhoCommented = await this.comentarioRepository.manager.getRepository('usuario').findOne({ where: { idUsuario: createComentarioDto.idUsuario } }) as any;

            if (pub && pub.idUsuario !== createComentarioDto.idUsuario) {
                await this.notificacionService.create({
                    idUsuario: pub.idUsuario,
                    titulo: 'Nuevo comentario',
                    mensaje: `@${userWhoCommented?.nombreUsuario || 'Alguien'} publicó un comentario en tu publicación.`,
                });
            }
        } catch (error) {
            console.error('Error sending comment notification:', error);
        }

        return saved;
    }

    async getByPublicacion(idPublicacion: number): Promise<Comentario[]> {
        return this.comentarioRepository.find({
            where: { idPublicacion },
            relations: ['usuario'],
            order: { idComentario: 'ASC' }
        });
    }
}
