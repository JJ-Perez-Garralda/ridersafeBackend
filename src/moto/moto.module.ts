import { Module } from '@nestjs/common';
import { MotoService } from './moto.service';
import { MotoController } from './moto.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Moto } from './entities/moto.entity';
import { AwsModule } from '../aws/aws.module';

@Module({
  imports: [TypeOrmModule.forFeature([Moto]), AwsModule],
  controllers: [MotoController],
  providers: [MotoService],
})
export class MotoModule { }
