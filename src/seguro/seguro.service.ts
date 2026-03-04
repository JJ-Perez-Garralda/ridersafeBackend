import { Injectable } from '@nestjs/common';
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
  ) {}
  create(createSeguroDto: CreateSeguroDto) {
    return 'This action adds a new seguro';
  }

  findAll() {
    return `This action returns all seguro`;
  }

  findOne(id: number) {
    return `This action returns a #${id} seguro`;
  }

  update(id: number, updateSeguroDto: UpdateSeguroDto) {
    return `This action updates a #${id} seguro`;
  }

  remove(id: number) {
    return `This action removes a #${id} seguro`;
  }
}
