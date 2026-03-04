import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMotoDto } from './dto/create-moto.dto';
import { UpdateMotoDto } from './dto/update-moto.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Moto } from './entities/moto.entity';
import { Repository } from 'typeorm';

@Injectable()
export class MotoService {
  constructor(
    @InjectRepository(Moto)
    private readonly motoRepository: Repository<Moto>,
  ) { }

  async create(createMotoDto: CreateMotoDto): Promise<Moto> {
    const newMoto = this.motoRepository.create(createMotoDto);
    return await this.motoRepository.save(newMoto);
  }

  async findAll(): Promise<Moto[]> {
    return await this.motoRepository.find();
  }

  async findOne(id: number): Promise<Moto> {
    const moto = await this.motoRepository.findOneBy({ idMoto: id });
    if (!moto) {
      throw new NotFoundException(`Moto con ID #${id} no encontrada`);
    }
    return moto;
  }

  async update(id: number, updateMotoDto: UpdateMotoDto): Promise<Moto> {
    const moto = await this.findOne(id);
    this.motoRepository.merge(moto, updateMotoDto);
    return await this.motoRepository.save(moto);
  }

  async remove(id: number): Promise<void> {
    const moto = await this.findOne(id);
    await this.motoRepository.remove(moto);
  }
}
