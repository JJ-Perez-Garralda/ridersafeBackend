import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../../user/entities/user.entity';

@Entity('ruta')
export class Ruta {
    @PrimaryGeneratedColumn({ name: 'idruta' })
    idRuta: number;

    @Column({ name: 'nombre', type: 'varchar', length: 255 })
    nombre: string;

    @Column({ name: 'coordenadas', type: 'jsonb' })
    coordenadas: [number, number][];

    @Column({ name: 'color', type: 'varchar', length: 50 })
    color: string;

    @Column({ name: 'idusuario', type: 'integer' })
    idUsuario: number;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'idusuario' })
    usuario: User;
}
