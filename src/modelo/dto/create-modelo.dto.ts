import { IsNumber, IsOptional, IsString } from "class-validator";

export class CreateModeloDto {
    @IsNumber({}, { message: 'El idMarca debe ser un número' })
    readonly idMarca: number;

    @IsString({ message: 'El nombre del modelo debe ser una cadena de texto' })
    readonly nombre: string;

    @IsOptional()
    @IsNumber({}, { message: 'El año del modelo debe ser un número' })
    readonly anio?: number;
}
