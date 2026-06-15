import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../../user/entities/user.entity';
import { Publicacion } from '../../publicacion/entities/publicacion.entity';

@Entity('megusta')
export class Megusta {
    @PrimaryGeneratedColumn({ name: 'idmegusta' })
    idMeGusta: number;

    @Column({ name: 'idusuario' })
    idUsuario: number;

    @Column({ name: 'idpublicacion' })
    idPublicacion: number;

    @ManyToOne(() => User, user => user.idUsuario)
    @JoinColumn({ name: 'idusuario' })
    usuario: User;

    @ManyToOne(() => Publicacion, pub => pub.idPublicacion)
    @JoinColumn({ name: 'idpublicacion' })
    publicacion: Publicacion;
}
