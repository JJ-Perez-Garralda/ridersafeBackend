import { IsEmail, IsNotEmpty, IsOptional, IsString, IsUrl } from "class-validator";

export class CreateUserDto {
        @IsEmail({}, { message: 'El correo no es válido' })
        @IsNotEmpty({ message: 'El correo es obligatorio' })
        readonly email: string;

        @IsString({ message: 'El nombre debe ser una cadena de texto' })
        @IsNotEmpty({ message: 'El nombre es obligatorio' })
        readonly nombre: string;

        @IsString({ message: 'Los apellidos deben ser una cadena de texto' })
        @IsNotEmpty({ message: 'Los apellidos son obligatorios' })
        readonly apellidos: string;

        @IsString({ message: 'La contraseña debe ser una cadena de texto' })
        @IsNotEmpty({ message: 'La contraseña es obligatoria' })
        readonly pass: string;

        @IsOptional()
        @IsUrl({}, { message: 'Debe ser una URL válida' })
        readonly fotoPerfil?: string;
}
