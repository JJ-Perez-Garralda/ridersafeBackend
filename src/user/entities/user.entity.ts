import { Column, Entity, PrimaryGeneratedColumn, Unique } from "typeorm";

@Entity('usuario')
@Unique(['email'])
export class User {
    @PrimaryGeneratedColumn({ name: 'idusuario' })
    idUsuario: number;

    @Column({ length: 100 })
    email: string;

    @Column({ length: 20 })
    nombre: string;

    @Column({ length: 60, nullable: true })
    apellidos: string;

    @Column({ name: 'nombreusuario', length: 30 })
    nombreUsuario: string;

    // select: false evita que la contraseña se envíe en los GET por defecto
    @Column({ type: 'varchar', length: 255, select: false })
    pass: string;

    @Column({ name: 'fotoperfil', length: 1024, nullable: true })
    fotoPerfil?: string;

    @Column({ name: 'kmrecorridos', type: 'int', default: 0 })
    kmRecorridos: number;
}
