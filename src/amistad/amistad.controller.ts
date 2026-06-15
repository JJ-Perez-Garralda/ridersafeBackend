import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { AmistadService } from './amistad.service';

@Controller('amistad')
export class AmistadController {
  constructor(private readonly amistadService: AmistadService) {}

  @Post('enviar')
  enviarSolicitud(@Body() body: { idSolicitante: number; idReceptor: number }) {
    return this.amistadService.enviarSolicitud(body.idSolicitante, body.idReceptor);
  }

  @Post('responder')
  responderSolicitud(@Body() body: { idSolicitante: number; idReceptor: number; aceptar: boolean }) {
    return this.amistadService.responderSolicitud(body.idSolicitante, body.idReceptor, body.aceptar);
  }

  @Get('pendientes/:idUsuario')
  obtenerPendientes(@Param('idUsuario') idUsuario: string) {
    return this.amistadService.obtenerPendientes(+idUsuario);
  }

  @Get('relaciones/:idUsuario')
  obtenerRelaciones(@Param('idUsuario') idUsuario: string) {
    return this.amistadService.obtenerTodasLasRelaciones(+idUsuario);
  }

  @Get('amigos/:idUsuario')
  obtenerAmigos(@Param('idUsuario') idUsuario: string) {
    return this.amistadService.obtenerAmigos(+idUsuario);
  }

  @Post('eliminar')
  eliminarAmistad(@Body() body: { idUsuario1: number; idUsuario2: number }) {
    return this.amistadService.eliminarAmistad(body.idUsuario1, body.idUsuario2);
  }
}
