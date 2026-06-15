import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../../user/entities/user.entity';
import { Publicacion } from '../../publicacion/entities/publicacion.entity';

@Entity('comentario')
export class Comentario {
    @PrimaryGeneratedColumn({ name: 'idcomentario' })
    idComentario: number;

    @Column({ name: 'idpublicacion' })
    idPublicacion: number;

    @Column({ name: 'idusuario' })
    idUsuario: number;

    @Column({ name: 'idcomentariopadre', nullable: true })
    idComentarioPadre?: number;

    @Column({ length: 256 })
    contenido: string;

    @ManyToOne(() => User, user => user.idUsuario)
    @JoinColumn({ name: 'idusuario' })
    usuario: User;

    @ManyToOne(() => Publicacion, pub => pub.idPublicacion)
    @JoinColumn({ name: 'idpublicacion' })
    publicacion: Publicacion;
}
