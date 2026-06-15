export class CreateComentarioDto {
    idPublicacion: number;
    idUsuario: number;
    idComentarioPadre?: number;
    contenido: string;
}
