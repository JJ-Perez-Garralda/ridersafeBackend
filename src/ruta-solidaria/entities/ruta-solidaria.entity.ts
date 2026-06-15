import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { User } from '../../user/entities/user.entity';

@Entity('ruta_solidaria')
export class RutaSolidaria {
    @PrimaryGeneratedColumn({ name: 'idrutasolidaria' })
    idRutaSolidaria: number;

    @Column({ name: 'titulo', type: 'varchar', length: 255 })
    titulo: string;

    @Column({ name: 'causa', type: 'text' })
    causa: string;

    @Column({ name: 'fechaevento', type: 'timestamp', nullable: true })
    fechaEvento: Date;

    @Column({ name: 'enlacedonacion', type: 'varchar', length: 500, nullable: true })
    enlaceDonacion: string;

    @Column({ name: 'enlacegooglemaps', type: 'varchar', length: 500, nullable: true })
    enlaceGoogleMaps: string;

    @Column({ name: 'objetivorecaudacion', type: 'decimal', precision: 10, scale: 2, nullable: true })
    objetivoRecaudacion: number;

    @Column({ name: 'recaudacionactual', type: 'decimal', precision: 10, scale: 2, default: 0 })
    recaudacionActual: number;

    @Column({ name: 'puntoencuentro', type: 'varchar', length: 255, nullable: true })
    puntoEncuentro: string;

    @Column({ name: 'foto', type: 'varchar', length: 500, nullable: true })
    foto: string;

    @CreateDateColumn({ name: 'fechacreacion' })
    fechaCreacion: Date;

    @Column({ name: 'idusuario', type: 'integer' })
    idUsuario: number;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'idusuario' })
    usuario: User;
}
