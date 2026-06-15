import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn, OneToMany } from "typeorm";
import { User } from "../../user/entities/user.entity";
import { Archivo } from "./archivo.entity";

@Entity('publicacion')
export class Publicacion {
    @PrimaryGeneratedColumn({ name: 'idpublicacion' })
    idPublicacion: number;

    @Column({ name: 'idusuario', type: 'int' })
    idUsuario: number;

    @Column({ name: 'postprivado', type: 'boolean', default: false })
    postPrivado: boolean;

    @Column({ name: 'texto', length: 1024, nullable: true })
    texto: string;

    @ManyToOne(() => User, user => user.idUsuario)
    @JoinColumn({ name: 'idusuario' })
    usuario: User;

    @OneToMany(() => Archivo, archivo => archivo.publicacion, { cascade: true })
    archivos: Archivo[];
}
