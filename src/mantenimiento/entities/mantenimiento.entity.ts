import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('mantenimiento')
export class Mantenimiento {
    @PrimaryGeneratedColumn()
    idMantenimiento: number;

    @Column({ type: 'int' })
    idMoto: number;

    @Column({ type: 'date', default: () => 'CURRENT_DATE' })
    fecha: Date;

    @Column({ type: 'int' })
    kilometros: number;

    @Column({ length: 200, nullable: true })
    descripcion: string;

}
