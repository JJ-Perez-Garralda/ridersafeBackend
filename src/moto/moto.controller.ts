import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile } from '@nestjs/common';
import { MotoService } from './moto.service';
import { CreateMotoDto } from './dto/create-moto.dto';
import { UpdateMotoDto } from './dto/update-moto.dto';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('moto')
export class MotoController {
  constructor(private readonly motoService: MotoService) { }

  @Post()
  @UseInterceptors(FileInterceptor('file'))
  create(@Body() createMotoDto: CreateMotoDto, @UploadedFile() file?: Express.Multer.File) {
    // Convierte campos numéricos porque multipart/form-data los envía como string
    const dtoFormateado: CreateMotoDto = {
      ...createMotoDto,
      idusuario: Number(createMotoDto.idusuario),
      idmodelo: Number(createMotoDto.idmodelo),
    };
    return this.motoService.create(dtoFormateado, file);
  }

  @Get()
  findAll() {
    return this.motoService.findAll();
  }

  @Get('user/:userId')
  findByUser(@Param('userId') userId: string) {
    return this.motoService.findByUser(+userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.motoService.findOne(+id);
  }

  @Patch(':id')
  @UseInterceptors(FileInterceptor('file'))
  update(@Param('id') id: string, @Body() updateMotoDto: UpdateMotoDto, @UploadedFile() file?: Express.Multer.File) {
    // Convierte campos numéricos por si vienen como string desde FormData o JSON plano
    const dtoFormateado: any = {
      ...updateMotoDto,
    };
    if (updateMotoDto.idusuario !== undefined) dtoFormateado.idusuario = Number(updateMotoDto.idusuario);
    if (updateMotoDto.idmodelo !== undefined) dtoFormateado.idmodelo = Number(updateMotoDto.idmodelo);
    if (updateMotoDto.idseguro !== undefined) dtoFormateado.idseguro = Number(updateMotoDto.idseguro);

    return this.motoService.update(+id, dtoFormateado, file);
  }

  @Patch(':id/principal')
  setPrincipal(@Param('id') id: string) {
    return this.motoService.setPrincipal(+id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.motoService.remove(+id);
  }
}
