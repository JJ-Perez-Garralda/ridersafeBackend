import { Injectable } from '@nestjs/common';
import { CreateSeguroDto } from './dto/create-seguro.dto';
import { UpdateSeguroDto } from './dto/update-seguro.dto';

@Injectable()
export class SeguroService {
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
