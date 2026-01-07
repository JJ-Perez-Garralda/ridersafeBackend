import { IsString } from "class-validator";

export class CreateMarcaDto {
    @IsString({ message: 'El nombre de la marca debe ser una cadena de texto' })
    readonly nombre: string;
}
