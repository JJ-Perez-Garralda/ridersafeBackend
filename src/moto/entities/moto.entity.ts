import { Column, Entity, PrimaryGeneratedColumn, Unique } from "typeorm";

@Entity('moto')
@Unique(['matricula'])
export class Moto {
    @PrimaryGeneratedColumn()
    idMoto: number;

    @Column({ length: 8, nullable: true })
    matricula: string;

    @Column({ length: 1024, nullable: true })
    foto?: string;

    @Column({ type: 'int', nullable: true })
    kilometros?: number;

    @Column({ type: 'int', nullable: true })
    kmSiguienteMantenimiento?: number;

    @Column({ type: 'int', nullable: true })
    kmAceite?: number;

    @Column({ type: 'int', nullable: true })
    kmFiltros?: number;

    @Column({ type: 'int', nullable: true })
    kmCadena?: number;

    @Column({ type: 'int', nullable: true })
    anio?: number;
}

