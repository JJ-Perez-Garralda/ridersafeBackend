import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMotoDto } from './dto/create-moto.dto';
import { UpdateMotoDto } from './dto/update-moto.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Moto } from './entities/moto.entity';
import { Repository } from 'typeorm';
import { AwsService } from '../aws/aws.service';

@Injectable()
export class MotoService {
  constructor(
    @InjectRepository(Moto)
    private readonly motoRepository: Repository<Moto>,
    private readonly awsService: AwsService,
  ) { }

  async create(createMotoDto: CreateMotoDto, file?: Express.Multer.File): Promise<Moto> {
    let finalImageUrl = createMotoDto.foto;
    if (file) {
      finalImageUrl = await this.awsService.uploadFile(file, 'Motos');
    }

    const newMoto = this.motoRepository.create({
      ...createMotoDto,
      idUsuario: Number(createMotoDto.idusuario),
      idModelo: Number(createMotoDto.idmodelo),
      foto: finalImageUrl,
    });
    return await this.motoRepository.save(newMoto);
  }

  async findAll(): Promise<Moto[]> {
    return await this.motoRepository.find({ relations: ['modelo', 'modelo.marca', 'usuario', 'seguro'] });
  }

  async findOne(id: number): Promise<Moto> {
    const moto = await this.motoRepository.findOne({
      where: { idMoto: id },
      relations: ['modelo', 'modelo.marca', 'usuario', 'seguro']
    });
    if (!moto) {
      throw new NotFoundException(`Moto con ID #${id} no encontrada`);
    }
    return moto;
  }

  async findByUser(userId: number): Promise<Moto[]> {
    return await this.motoRepository.find({
      where: { idUsuario: userId },
      relations: ['modelo', 'modelo.marca', 'seguro']
    });
  }

  async update(id: number, updateMotoDto: UpdateMotoDto, file?: Express.Multer.File): Promise<Moto> {
    const moto = await this.findOne(id);

    // Map properties explicitly because DTO has lowercase keys
    const mergedData: Partial<Moto> = { ...updateMotoDto };

    if (file) {
      mergedData.foto = await this.awsService.uploadFile(file, 'Motos');
    }

    if (updateMotoDto.idusuario !== undefined) {
      mergedData.idUsuario = Number(updateMotoDto.idusuario);
    }
    if (updateMotoDto.idmodelo !== undefined) {
      mergedData.idModelo = Number(updateMotoDto.idmodelo);
    }
    if (updateMotoDto.idseguro !== undefined) {
      mergedData.idSeguro = Number(updateMotoDto.idseguro);
    }

    this.motoRepository.merge(moto, mergedData);
    return await this.motoRepository.save(moto);
  }

  async remove(id: number): Promise<void> {
    const moto = await this.findOne(id);
    await this.motoRepository.remove(moto);
  }

  async setPrincipal(id: number): Promise<Moto> {
    const moto = await this.findOne(id);
    const userMotos = await this.findByUser(moto.idUsuario);
    
    for (const m of userMotos) {
      if (m.idMoto !== id && m.esPrincipal) {
        m.esPrincipal = false;
        await this.motoRepository.save(m);
      }
    }
    
    moto.esPrincipal = true;
    return await this.motoRepository.save(moto);
  }
}
