import { IsNotEmpty, IsNumber, IsOptional, IsString, IsUrl, MaxLength, Min, MinLength } from "class-validator";

export class CreateMotoDto {
    @IsNotEmpty()
    @IsNumber()
    readonly idusuario: number;

    @IsNotEmpty()
    @IsNumber()
    readonly idmodelo: number;

    @IsOptional()
    @IsNumber()
    readonly idseguro?: number;

    @IsOptional()
    @IsString()
    @MaxLength(7, { message: 'Una matricula esta compuesta por 7 caracteres' })
    @MinLength(7, { message: 'Una matricula esta compuesta por 7 caracteres' })
    readonly matricula?: string;

    @IsOptional()
    @IsString()
    readonly nombre?: string;

    @IsOptional()
    @IsString()
    readonly descripcion?: string;

    @IsOptional()
    @IsUrl({}, { message: 'Debe ser una URL válida' })
    readonly foto?: string;

    @IsOptional()
    @IsNumber({}, { message: 'Los kilometros deben ser un número' })
    @Min(0, { message: 'Los kilometros no pueden ser negativos' })
    readonly kilometros?: number;

    @IsOptional()
    @IsNumber({}, { message: 'Los km para el siguiente mantenimiento deben ser un número' })
    @Min(0, { message: 'Los km para el siguiente mantenimiento no pueden ser negativos' })
    readonly kmSiguienteMantenimiento?: number;

    @IsOptional()
    @IsNumber({}, { message: 'Los km para el cambio de aceite deben ser un número' })
    @Min(0, { message: 'Los km para el cambio de aceite no pueden ser negativos' })
    readonly kmAceite?: number;

    @IsOptional()
    @IsNumber({}, { message: 'Los km para el cambio de filtros deben ser un número' })
    @Min(0, { message: 'Los km para el cambio de filtros no pueden ser negativos' })
    readonly kmFiltros?: number;

    @IsOptional()
    @IsNumber({}, { message: 'Los km para el cambio de cadena deben ser un número' })
    @Min(0, { message: 'Los km para el cambio de cadena no pueden ser negativos' })
    readonly kmCadena?: number;
}
