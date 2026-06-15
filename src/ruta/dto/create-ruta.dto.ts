import { IsString, IsNotEmpty, IsNumber, IsArray } from 'class-validator';

export class CreateRutaDto {
    @IsString()
    @IsNotEmpty()
    nombre: string;

    @IsArray()
    @IsNotEmpty()
    coordenadas: [number, number][];

    @IsString()
    @IsNotEmpty()
    color: string;

    @IsNumber()
    @IsNotEmpty()
    idusuario: number;
}
