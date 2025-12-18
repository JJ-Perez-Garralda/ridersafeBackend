import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { MotoModule } from './moto/moto.module';
import { ModeloModule } from './modelo/modelo.module';
import { MarcaModule } from './marca/marca.module';
import { SeguroModule } from './seguro/seguro.module';
import { MantenimientoModule } from './mantenimiento/mantenimiento.module';

@Module({
  imports: [UserModule, MotoModule, ModeloModule, MarcaModule, SeguroModule, MantenimientoModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
