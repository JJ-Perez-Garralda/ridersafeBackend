import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { MegustaService } from './megusta.service';
import { ToggleMegustaDto } from './dto/toggle-megusta.dto';

@Controller('megusta')
export class MegustaController {
    constructor(private readonly megustaService: MegustaService) {}

    @Post('toggle')
    toggle(@Body() toggleDto: ToggleMegustaDto) {
        return this.megustaService.toggle(toggleDto);
    }

    @Get('publicacion/:id/count')
    getCount(@Param('id') id: string) {
        return this.megustaService.getByPublicacion(+id);
    }

    @Get('publicacion/:id/hasUserLiked')
    hasUserLiked(@Param('id') id: string, @Query('userId') userId: string) {
        return this.megustaService.hasUserLiked(+id, +userId);
    }
}
