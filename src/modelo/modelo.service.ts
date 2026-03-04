import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateModeloDto } from './dto/create-modelo.dto';
import { UpdateModeloDto } from './dto/update-modelo.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Modelo } from './entities/modelo.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ModeloService {
  constructor(
    @InjectRepository(Modelo)
    private readonly modeloRepository: Repository<Modelo>,
  ) { }

  async create(createModeloDto: CreateModeloDto) {
    const nuevoModelo = this.modeloRepository.create(createModeloDto);
    return await this.modeloRepository.save(nuevoModelo);
  }

  async findAll() {
    return await this.modeloRepository.find({ relations: ['marca'] });
  }

  async findOne(id: number) {
    const modelo = await this.modeloRepository.findOne({
      where: { idModelo: id },
      relations: ['marca']
    });
    if (!modelo) {
      throw new NotFoundException(`Modelo #${id} no encontrado`);
    }
    return modelo;
  }

  async update(id: number, updateModeloDto: UpdateModeloDto) {
    const modelo = await this.findOne(id);
    this.modeloRepository.merge(modelo, updateModeloDto);
    return await this.modeloRepository.save(modelo);
  }

  async remove(id: number) {
    const modelo = await this.findOne(id);
    return await this.modeloRepository.remove(modelo);
  }
}
