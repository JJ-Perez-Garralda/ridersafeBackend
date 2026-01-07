import { IsNumber, IsOptional, IsString, Min } from "class-validator";

export class CreateMantenimientoDto {
    @IsNumber({}, { message: 'El id de la moto debe ser un número' })
    readonly idMoto: number;

    @IsNumber({}, { message: 'Los kilometros deben ser un número' })
    @Min(0, { message: 'Los kilometros no pueden ser negativos' })
    readonly kilometros: number;

    @IsString({ message: 'La descripción debe ser una cadena de texto' })
    @IsOptional()
    readonly descripcion?: string;

}
