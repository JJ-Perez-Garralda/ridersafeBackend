import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateRutaSolidariaDto } from './dto/create-ruta-solidaria.dto';
import { UpdateRutaSolidariaDto } from './dto/update-ruta-solidaria.dto';
import { RutaSolidaria } from './entities/ruta-solidaria.entity';
import { ParticipanteRutaSolidaria } from './entities/participante-ruta-solidaria.entity';
import { AwsService } from '../aws/aws.service';

@Injectable()
export class RutaSolidariaService {
  constructor(
    @InjectRepository(RutaSolidaria)
    private readonly rutaSolidariaRepository: Repository<RutaSolidaria>,
    @InjectRepository(ParticipanteRutaSolidaria)
    private readonly participanteRepository: Repository<ParticipanteRutaSolidaria>,
    private readonly awsService: AwsService,
  ) {}

  async create(createRutaSolidariaDto: any, file?: Express.Multer.File) {
    if (file) {
      const fotoUrl = await this.awsService.uploadFile(file, 'RutasSolidarias');
      createRutaSolidariaDto.foto = fotoUrl;
    }
    if (createRutaSolidariaDto.objetivoRecaudacion) {
      createRutaSolidariaDto.objetivoRecaudacion = parseFloat(createRutaSolidariaDto.objetivoRecaudacion);
    }
    const nuevaRuta = this.rutaSolidariaRepository.create(createRutaSolidariaDto);
    return await this.rutaSolidariaRepository.save(nuevaRuta);
  }

  async findAll() {
    const rutas = await this.rutaSolidariaRepository.find({
      relations: ['usuario'],
      order: { fechaCreacion: 'DESC' }
    });

    // Add participant count for each route
    return Promise.all(rutas.map(async (ruta) => {
      const participantesCount = await this.participanteRepository.count({
        where: { idRutaSolidaria: ruta.idRutaSolidaria }
      });
      // Get all participants list to know who is enrolled
      const participantes = await this.participanteRepository.find({
        where: { idRutaSolidaria: ruta.idRutaSolidaria }
      });
      return {
        ...ruta,
        totalParticipantes: participantesCount,
        participantes: participantes.map(p => p.idUsuario)
      };
    }));
  }

  async findOne(id: number) {
    const ruta = await this.rutaSolidariaRepository.findOne({
      where: { idRutaSolidaria: id },
      relations: ['usuario']
    });

    if (!ruta) return null;

    const participantesCount = await this.participanteRepository.count({
      where: { idRutaSolidaria: id }
    });
    
    const participantes = await this.participanteRepository.find({
      where: { idRutaSolidaria: id }
    });

    return {
      ...ruta,
      totalParticipantes: participantesCount,
      participantes: participantes.map(p => p.idUsuario)
    };
  }

  async update(id: number, updateRutaSolidariaDto: any, file?: Express.Multer.File) {
    if (file) {
      const fotoUrl = await this.awsService.uploadFile(file, 'RutasSolidarias');
      updateRutaSolidariaDto.foto = fotoUrl;
    }
    if (updateRutaSolidariaDto.objetivoRecaudacion) {
      updateRutaSolidariaDto.objetivoRecaudacion = parseFloat(updateRutaSolidariaDto.objetivoRecaudacion);
    }
    await this.rutaSolidariaRepository.update(id, updateRutaSolidariaDto);
    return this.findOne(id);
  }

  async remove(id: number) {
    return await this.rutaSolidariaRepository.delete(id);
  }

  async apuntar(idRutaSolidaria: number, idUsuario: number) {
    const existe = await this.participanteRepository.findOne({
      where: { idRutaSolidaria, idUsuario }
    });
    if (existe) return existe; // Ya apuntado

    const participante = this.participanteRepository.create({
      idRutaSolidaria,
      idUsuario
    });
    return await this.participanteRepository.save(participante);
  }

  async desapuntar(idRutaSolidaria: number, idUsuario: number) {
    return await this.participanteRepository.delete({ idRutaSolidaria, idUsuario });
  }
}
