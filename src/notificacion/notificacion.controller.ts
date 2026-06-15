import { Controller, Get, Post, Body, Patch, Param } from '@nestjs/common';
import { NotificacionService } from './notificacion.service';
import { CreateNotificacionDto } from './dto/create-notificacion.dto';

@Controller('notificacion')
export class NotificacionController {
  constructor(private readonly notificacionService: NotificacionService) { }

  @Post()
  create(@Body() createNotificacionDto: CreateNotificacionDto) {
    return this.notificacionService.create(createNotificacionDto);
  }

  @Get('user/:userId')
  findByUser(@Param('userId') userId: string) {
    return this.notificacionService.findByUser(+userId);
  }

  @Patch(':id/read')
  markAsRead(@Param('id') id: string) {
    return this.notificacionService.markAsRead(+id);
  }

  @Post('test-cron')
  testCron() {
    return this.notificacionService.checkSegurosCaducados();
  }
}
