import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Amistad, AmistadEstado } from './entities/amistad.entity';
import { NotificacionService } from '../notificacion/notificacion.service';

@Injectable()
export class AmistadService {
  constructor(
    @InjectRepository(Amistad)
    private amistadRepository: Repository<Amistad>,
    private notificacionService: NotificacionService,
  ) { }

  async enviarSolicitud(idSolicitante: number, idReceptor: number) {
    if (idSolicitante === idReceptor) {
      throw new BadRequestException('No puedes enviarte una solicitud a ti mismo.');
    }

    // Comprobar si ya existe una relación previa
    const existe = await this.amistadRepository.findOne({
      where: [
        { idSolicitante, idReceptor },
        { idSolicitante: idReceptor, idReceptor: idSolicitante }
      ]
    });

    if (existe) {
      return { message: 'Ya existe una solicitud o amistad previa con este usuario.', estado: existe.estado };
    }

    const nuevaAmistad = this.amistadRepository.create({
      idSolicitante,
      idReceptor,
      estado: AmistadEstado.PENDIENTE
    });

    await this.amistadRepository.save(nuevaAmistad);

    // Trigger notification
    try {
      const solicitante = await this.amistadRepository.manager.getRepository('usuario').findOne({ where: { idUsuario: idSolicitante } }) as any;
      await this.notificacionService.create({
        idUsuario: idReceptor,
        titulo: 'Solicitud de conexión',
        mensaje: `@${solicitante?.nombreUsuario || 'Alguien'} quiere conectar contigo.`,
      });
    } catch (error) {
      console.error('Error sending friend request notification:', error);
    }

    return { message: 'Solicitud enviada correctamente', estado: AmistadEstado.PENDIENTE };
  }

  async responderSolicitud(idSolicitante: number, idReceptor: number, aceptar: boolean) {
    const solicitud = await this.amistadRepository.findOne({
      where: { idSolicitante, idReceptor, estado: AmistadEstado.PENDIENTE }
    });

    if (!solicitud) {
      throw new BadRequestException('Solicitud no encontrada o ya ha sido respondida.');
    }

    if (aceptar) {
      solicitud.estado = AmistadEstado.ACEPTADA;
      await this.amistadRepository.save(solicitud);
      return { message: 'Solicitud aceptada. ¡Ahora son amigos!' };
    } else {
      // Si la rechaza, se puede borrar directamente o marcarla como RECHAZADA.
      await this.amistadRepository.remove(solicitud);
      return { message: 'Solicitud eliminada/rechazada.' };
    }
  }

  async obtenerPendientes(idUsuario: number) {
    // Busca las solicitudes donde tú eres el RECEPTOR
    return this.amistadRepository.find({
      where: { idReceptor: idUsuario, estado: AmistadEstado.PENDIENTE },
      relations: ['solicitante'] // Para mostrar la foto/nombre de quien te la envía
    });
  }

  async obtenerTodasLasRelaciones(idUsuario: number) {
    // Sirve para que el frontal sepa el estado de los botones "Añadir", "Pendiente" o "Amigos"
    return this.amistadRepository.find({
      where: [
        { idSolicitante: idUsuario },
        { idReceptor: idUsuario }
      ]
    });
  }
  async obtenerAmigos(idUsuario: number) {
    // Busca las relaciones aceptadas donde el usuario sea solicitante o receptor
    const relaciones = await this.amistadRepository.find({
      where: [
        { idSolicitante: idUsuario, estado: AmistadEstado.ACEPTADA },
        { idReceptor: idUsuario, estado: AmistadEstado.ACEPTADA }
      ],
      relations: ['solicitante', 'receptor']
    });

    // Filtra para devolver solo la información del "otro" usuario (el amigo)
    const amigos = relaciones.map(rel => {
      if (rel.idSolicitante === idUsuario) {
        return rel.receptor;
      } else {
        return rel.solicitante;
      }
    });

    return amigos;
  }

  async eliminarAmistad(idUsuario1: number, idUsuario2: number) {
    const relacion = await this.amistadRepository.findOne({
      where: [
        { idSolicitante: idUsuario1, idReceptor: idUsuario2 },
        { idSolicitante: idUsuario2, idReceptor: idUsuario1 }
      ]
    });

    if (!relacion) {
      throw new BadRequestException('No se encontró la amistad o solicitud.');
    }

    await this.amistadRepository.remove(relacion);
    return { message: 'Amistad o solicitud eliminada correctamente.' };
  }
}
