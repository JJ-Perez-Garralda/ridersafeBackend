import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { RutaSolidariaService } from './ruta-solidaria.service';
import { CreateRutaSolidariaDto } from './dto/create-ruta-solidaria.dto';
import { UpdateRutaSolidariaDto } from './dto/update-ruta-solidaria.dto';

@Controller('ruta-solidaria')
export class RutaSolidariaController {
  constructor(private readonly rutaSolidariaService: RutaSolidariaService) {}

  @Post()
  @UseInterceptors(FileInterceptor('file'))
  create(@Body() createRutaSolidariaDto: any, @UploadedFile() file: Express.Multer.File) {
    return this.rutaSolidariaService.create(createRutaSolidariaDto, file);
  }

  @Get()
  findAll() {
    return this.rutaSolidariaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.rutaSolidariaService.findOne(+id);
  }

  @Patch(':id')
  @UseInterceptors(FileInterceptor('file'))
  update(@Param('id') id: string, @Body() updateRutaSolidariaDto: any, @UploadedFile() file: Express.Multer.File) {
    return this.rutaSolidariaService.update(+id, updateRutaSolidariaDto, file);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.rutaSolidariaService.remove(+id);
  }

  @Post(':id/apuntar/:idUsuario')
  apuntar(@Param('id') id: string, @Param('idUsuario') idUsuario: string) {
    return this.rutaSolidariaService.apuntar(+id, +idUsuario);
  }

  @Delete(':id/desapuntar/:idUsuario')
  desapuntar(@Param('id') id: string, @Param('idUsuario') idUsuario: string) {
    return this.rutaSolidariaService.desapuntar(+id, +idUsuario);
  }
}
