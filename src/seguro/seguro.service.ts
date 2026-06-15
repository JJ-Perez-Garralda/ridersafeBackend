import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateSeguroDto } from './dto/create-seguro.dto';
import { UpdateSeguroDto } from './dto/update-seguro.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Seguro } from './entities/seguro.entity';
import { Repository } from 'typeorm';

@Injectable()
export class SeguroService {
  constructor(
    @InjectRepository(Seguro)
    private readonly seguroRepository: Repository<Seguro>,
  ) { }
  async create(createSeguroDto: CreateSeguroDto): Promise<Seguro> {
    const nuevoSeguro = this.seguroRepository.create({
      Empresa: createSeguroDto.compania,
      NumPoliza: createSeguroDto.numPoliza,
      tlfContacto: createSeguroDto.tlfContacto,
      prefijo: createSeguroDto.prefijo,
      precio: createSeguroDto.precio ? Number(createSeguroDto.precio) : undefined,
      fechaVencimiento: createSeguroDto.fechaVencimiento ? new Date(createSeguroDto.fechaVencimiento) : undefined,
    });
    return await this.seguroRepository.save(nuevoSeguro);
  }

  async findAll(): Promise<Seguro[]> {
    return await this.seguroRepository.find();
  }

  async findOne(id: number): Promise<Seguro> {
    const seguro = await this.seguroRepository.findOne({ where: { idSeguro: id } });
    if (!seguro) {
      throw new NotFoundException(`Seguro con id ${id} no encontrado`);
    }
    return seguro;
  }

  update(id: number, updateSeguroDto: UpdateSeguroDto) {
    return `This action updates a #${id} seguro`;
  }

  remove(id: number) {
    return `This action removes a #${id} seguro`;
  }
}
