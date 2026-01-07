import { IsNotEmpty, IsNumber, IsOptional, IsString, IsUrl, MaxLength, Min, MinLength } from "class-validator";

export class CreateMotoDto {
    @IsString()
    @IsNotEmpty({ message: 'La matricula es obligatoria' })
    @MaxLength(7, { message: 'Una matricula esta compuesta por 7 caracteres' })
    @MinLength(7, { message: 'Una matricula esta compuesta por 7 caracteres' })
    readonly matricula: string;

    @IsUrl({}, { message: 'Debe ser una URL válida' })
    @IsOptional()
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

    @IsOptional()
    @IsNumber({}, { message: 'El año debe ser un número' })
    @Min(1902, { message: 'La primera moto se invento en 1902' })
    readonly anio?: number;
}
