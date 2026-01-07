import { Column, Entity, PrimaryGeneratedColumn, Unique } from "typeorm";

@Entity('seguro')
@Unique(['NumPoliza'])
export class Seguro {
    @PrimaryGeneratedColumn()
    idSeguro: number;

    @Column({ length: 100 })
    Empresa: string;

    @Column({ length: 100 })
    NumPoliza: string;

    @Column({ length: 9, nullable: true })
    tlfContacto: string;

    @Column({ length: 3, nullable: true, default: '34' })
    prefijo: string; // Ejemplo: '34', '400'

    @Column({ type: 'int', nullable: true })
    precio?: number;
}
