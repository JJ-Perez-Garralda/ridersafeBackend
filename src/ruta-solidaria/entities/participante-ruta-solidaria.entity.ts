import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { User } from '../../user/entities/user.entity';
import { RutaSolidaria } from './ruta-solidaria.entity';

@Entity('participante_ruta_solidaria')
export class ParticipanteRutaSolidaria {
    @PrimaryGeneratedColumn({ name: 'idparticipante' })
    idParticipante: number;

    @Column({ name: 'idrutasolidaria', type: 'integer' })
    idRutaSolidaria: number;

    @Column({ name: 'idusuario', type: 'integer' })
    idUsuario: number;

    @CreateDateColumn({ name: 'fechainscripcion' })
    fechaInscripcion: Date;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'idusuario' })
    usuario: User;

    @ManyToOne(() => RutaSolidaria)
    @JoinColumn({ name: 'idrutasolidaria' })
    rutaSolidaria: RutaSolidaria;
}
