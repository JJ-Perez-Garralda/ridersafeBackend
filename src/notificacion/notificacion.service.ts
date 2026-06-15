import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThanOrEqual, Repository } from 'typeorm';
import { CreateNotificacionDto } from './dto/create-notificacion.dto';
import { Notificacion } from './entities/notificacion.entity';
import { Moto } from '../moto/entities/moto.entity';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class NotificacionService {
  private readonly logger = new Logger(NotificacionService.name);

  constructor(
    @InjectRepository(Notificacion)
    private readonly notificacionRepository: Repository<Notificacion>,
    @InjectRepository(Moto)
    private readonly motoRepository: Repository<Moto>,
  ) { }

  async create(createDto: CreateNotificacionDto): Promise<Notificacion> {
    const notif = this.notificacionRepository.create(createDto);
    return await this.notificacionRepository.save(notif);
  }

  async findByUser(idUsuario: number): Promise<Notificacion[]> {
    return await this.notificacionRepository.find({
      where: { idUsuario },
      order: { fechaCreacion: 'DESC' },
    });
  }

  async markAsRead(idNotificacion: number): Promise<Notificacion | null> {
    const notif = await this.notificacionRepository.findOne({ where: { idNotificacion } });
    if (notif) {
      notif.leido = true;
      return await this.notificacionRepository.save(notif);
    }
    return null;
  }

  @Cron(CronExpression.EVERY_DAY_AT_9AM)
  async checkSegurosCaducados() {
    this.logger.log('Iniciando comprobación diaria de seguros caducados...');

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const motosConSeguroCaducado = await this.motoRepository.find({
      relations: ['seguro'],
      where: {
        seguro: {
          fechaVencimiento: LessThanOrEqual(today)
        }
      }
    });

    for (const moto of motosConSeguroCaducado) {
      if (moto.seguro && moto.idUsuario && moto.seguro.fechaVencimiento) {
        // Create notification
        const titulo = 'Seguro Caducado / Próximo a caducar';
        const mensaje = `El seguro de la moto "${moto.nombre || moto.matricula}" está caducado o vence hoy (${moto.seguro.fechaVencimiento.toISOString().split('T')[0]}). Por favor, revísalo.`;

        // Evitar duplicados diarios
        const notifExistente = await this.notificacionRepository.findOne({
          where: { idUsuario: moto.idUsuario, titulo, mensaje }
        });

        if (!notifExistente) {
          await this.create({ idUsuario: moto.idUsuario, titulo, mensaje });
          this.logger.log(`Notificacion enviada a usuario ${moto.idUsuario} sobre seguro de moto ${moto.idMoto}`);
        }
      }
    }
    this.logger.log('Comprobación de seguros finalizada.');
  }
}

