import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../../user/entities/user.entity';

export enum AmistadEstado {
    PENDIENTE = 'PENDIENTE',
    ACEPTADA = 'ACEPTADA',
    RECHAZADA = 'RECHAZADA'
}

@Entity('amistad')
export class Amistad {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    idSolicitante: number;

    @Column()
    idReceptor: number;

    @Column({
        type: 'enum',
        enum: AmistadEstado,
        default: AmistadEstado.PENDIENTE
    })
    estado: AmistadEstado;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'idSolicitante', referencedColumnName: 'idUsuario' })
    solicitante: User;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'idReceptor', referencedColumnName: 'idUsuario' })
    receptor: User;
}
