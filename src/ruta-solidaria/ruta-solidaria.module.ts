import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RutaSolidariaService } from './ruta-solidaria.service';
import { RutaSolidariaController } from './ruta-solidaria.controller';
import { RutaSolidaria } from './entities/ruta-solidaria.entity';
import { ParticipanteRutaSolidaria } from './entities/participante-ruta-solidaria.entity';
import { AwsModule } from '../aws/aws.module';

@Module({
  imports: [TypeOrmModule.forFeature([RutaSolidaria, ParticipanteRutaSolidaria]), AwsModule],
  controllers: [RutaSolidariaController],
  providers: [RutaSolidariaService],
})
export class RutaSolidariaModule {}
