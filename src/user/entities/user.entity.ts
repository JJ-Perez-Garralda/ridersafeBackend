import { Column, Entity, PrimaryGeneratedColumn, Unique } from "typeorm";

@Entity('usuario')
@Unique(['email'])
export class User {
    @PrimaryGeneratedColumn()
    idUsuario: number;

    @Column({ length: 100 })
    email: string;

    @Column({ length: 20 })
    nombre: string;

    @Column({ length: 60, nullable: true })
    apellidos: string;

    @Column({ length: 30 })
    nombreUsuario: string;

    // select: false evita que la contraseña se envíe en los GET por defecto
    @Column({ type: 'char', length: 32, select: false })
    pass: string;

    @Column({ length: 1024, nullable: true })
    fotoPerfil?: string;

    @Column({ type: 'int', default: 0 })
    kmRecorridos: number;
}
