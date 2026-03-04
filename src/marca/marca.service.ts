import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMarcaDto } from './dto/create-marca.dto';
import { UpdateMarcaDto } from './dto/update-marca.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Marca } from './entities/marca.entity';
import { Repository } from 'typeorm';

@Injectable()
export class MarcaService {
  constructor(
    @InjectRepository(Marca)
    private readonly marcaRepository: Repository<Marca>,
  ) { }

  async create(createMarcaDto: CreateMarcaDto) {
    const nuevaMarca = this.marcaRepository.create(createMarcaDto);
    return await this.marcaRepository.save(nuevaMarca);
  }

  async findAll() {
    return await this.marcaRepository.find({ relations: ['modelos'] });
  }

  async findOne(id: number) {
    const marca = await this.marcaRepository.findOne({
      where: { idMarca: id },
      relations: ['modelos']
    });
    if (!marca) {
      throw new NotFoundException(`Marca #${id} no encontrada`);
    }
    return marca;
  }

  async update(id: number, updateMarcaDto: UpdateMarcaDto) {
    const marca = await this.findOne(id);
    this.marcaRepository.merge(marca, updateMarcaDto);
    return await this.marcaRepository.save(marca);
  }

  async remove(id: number) {
    const marca = await this.findOne(id);
    return await this.marcaRepository.remove(marca);
  }
}
