import { Controller, Get, Post, Body, Param, UseInterceptors, UploadedFile, Delete } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { PublicacionService } from './publicacion.service';
import { CreatePublicacionDto } from './dto/create-publicacion.dto';

@Controller('publicacion')
export class PublicacionController {
    constructor(private readonly publicacionService: PublicacionService) { }

    @Post()
    @UseInterceptors(FileInterceptor('file'))
    create(@Body() createPublicacionDto: CreatePublicacionDto, @UploadedFile() file: Express.Multer.File) {
        return this.publicacionService.create(createPublicacionDto, file);
    }

    @Get('user/:userId')
    getPostsByUser(@Param('userId') userId: string) {
        return this.publicacionService.getPostsByUser(+userId);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.publicacionService.remove(+id);
    }
}
