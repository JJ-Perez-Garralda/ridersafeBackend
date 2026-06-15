import { IsInt, IsString } from "class-validator";

export class CreateNotificacionDto {
    @IsInt()
    readonly idUsuario: number;

    @IsString()
    readonly titulo: string;

    @IsString()
    readonly mensaje: string;
}
