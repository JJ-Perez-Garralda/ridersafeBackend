import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('notificacion')
export class Notificacion {
    @PrimaryGeneratedColumn({ name: 'idnotificacion' })
    idNotificacion: number;

    @Column({ name: 'idusuario', type: 'int' })
    idUsuario: number;

    @Column({ name: 'titulo', length: 255 })
    titulo: string;

    @Column({ name: 'mensaje', type: 'text' })
    mensaje: string;

    @Column({ name: 'leido', type: 'boolean', default: false })
    leido: boolean;

    @CreateDateColumn({ name: 'fechacreacion' })
    fechaCreacion: Date;
}
