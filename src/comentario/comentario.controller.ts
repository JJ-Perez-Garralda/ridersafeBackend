import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ComentarioService } from './comentario.service';
import { CreateComentarioDto } from './dto/create-comentario.dto';

@Controller('comentario')
export class ComentarioController {
    constructor(private readonly comentarioService: ComentarioService) {}

    @Post()
    create(@Body() createComentarioDto: CreateComentarioDto) {
        return this.comentarioService.create(createComentarioDto);
    }

    @Get('publicacion/:id')
    getByPublicacion(@Param('id') id: string) {
        return this.comentarioService.getByPublicacion(+id);
    }
}
