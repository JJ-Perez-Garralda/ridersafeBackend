import { IsOptional, IsString } from "class-validator";

export class CreateSeguroDto {
    @IsString({ message: 'La compañía debe ser una cadena de texto' })
    readonly compania: string;

    @IsString({ message: 'El número de póliza debe ser una cadena de texto' })
    readonly numPoliza: string;

    @IsString({ message: 'El teléfono de contacto debe ser una cadena de texto' })
    readonly tlfContacto: string;

    @IsString({ message: 'El prefijo debe ser una cadena de texto' })
    readonly prefijo: string;

    @IsOptional()
    @IsString({ message: 'El precio debe ser una cadena de texto' })
    readonly precio: string;

    @IsOptional()
    readonly fechaVencimiento?: string;
}
