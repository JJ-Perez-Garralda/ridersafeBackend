import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PublicacionService } from './publicacion.service';
import { PublicacionController } from './publicacion.controller';
import { Publicacion } from './entities/publicacion.entity';
import { Archivo } from './entities/archivo.entity';
import { AwsModule } from '../aws/aws.module';

@Module({
  imports: [TypeOrmModule.forFeature([Publicacion, Archivo]), AwsModule],
  controllers: [PublicacionController],
  providers: [PublicacionService],
  exports: [PublicacionService],
})
export class PublicacionModule { }
