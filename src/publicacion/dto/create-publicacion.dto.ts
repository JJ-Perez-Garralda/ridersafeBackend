import { IsBoolean, IsNumber, IsOptional, IsString } from "class-validator";

export class CreatePublicacionDto {
    @IsNumber()
    readonly idusuario: number;

    @IsOptional()
    @IsString()
    readonly texto?: string;

    @IsOptional()
    @IsBoolean()
    readonly postprivado?: boolean;

    @IsOptional()
    @IsString()
    readonly imageUrl?: string;
}
