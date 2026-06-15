import { Controller, Post, Body, Get, Param, Delete } from '@nestjs/common';
import { RutaService } from './ruta.service';
import { CreateRutaDto } from './dto/create-ruta.dto';

@Controller('ruta')
export class RutaController {
    constructor(private readonly rutaService: RutaService) { }

    @Post()
    create(@Body() createRutaDto: CreateRutaDto) {
        return this.rutaService.create(createRutaDto);
    }

    @Get('user/:userId')
    findByUser(@Param('userId') userId: string) {
        return this.rutaService.findByUser(+userId);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.rutaService.remove(+id);
    }
}
