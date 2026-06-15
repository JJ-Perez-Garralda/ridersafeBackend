import { PartialType } from '@nestjs/mapped-types';
import { CreateRutaSolidariaDto } from './create-ruta-solidaria.dto';

export class UpdateRutaSolidariaDto extends PartialType(CreateRutaSolidariaDto) {}
