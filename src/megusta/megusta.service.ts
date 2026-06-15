import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Megusta } from './entities/megusta.entity';
import { ToggleMegustaDto } from './dto/toggle-megusta.dto';
import { NotificacionService } from '../notificacion/notificacion.service';
import { PublicacionService } from '../publicacion/publicacion.service';

@Injectable()
export class MegustaService {
    constructor(
        @InjectRepository(Megusta)
        private megustaRepository: Repository<Megusta>,
        private notificacionService: NotificacionService,
        private publicacionService: PublicacionService,
    ) { }

    async toggle(toggleDto: ToggleMegustaDto): Promise<{ status: string }> {
        const { idUsuario, idPublicacion } = toggleDto;
        const exists = await this.megustaRepository.findOne({ where: { idUsuario, idPublicacion }, relations: ['usuario'] });

        if (exists) {
            await this.megustaRepository.remove(exists);
            return { status: 'removed' };
        } else {
            const nuevo = this.megustaRepository.create({ idUsuario, idPublicacion });
            const saved = await this.megustaRepository.save(nuevo);

            // Trigger notification
            try {
                const pub = await this.publicacionService.findOne(idPublicacion);

                const userWhoLiked = await this.megustaRepository.manager.getRepository('usuario').findOne({ where: { idUsuario } }) as any;

                if (pub && pub.idUsuario !== idUsuario) {
                    await this.notificacionService.create({
                        idUsuario: pub.idUsuario,
                        titulo: '¡Nuevo Me gusta!',
                        mensaje: `@${userWhoLiked?.nombreUsuario || 'Alguien'} le gusta tu publicación!`,
                    });
                }
            } catch (error) {
                console.error('Error sending like notification:', error);
            }

            return { status: 'added' };
        }
    }

    async getByPublicacion(idPublicacion: number): Promise<number> {
        return this.megustaRepository.count({ where: { idPublicacion } });
    }

    async hasUserLiked(idPublicacion: number, idUsuario: number): Promise<boolean> {
        const exists = await this.megustaRepository.findOne({ where: { idPublicacion, idUsuario } });
        return !!exists;
    }
}
