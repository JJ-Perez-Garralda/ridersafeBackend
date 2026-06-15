import { Column, Entity, PrimaryGeneratedColumn, Unique } from "typeorm";

@Entity('seguro')
@Unique(['NumPoliza'])
export class Seguro {
    @PrimaryGeneratedColumn({ name: 'idseguro' })
    idSeguro: number;

    @Column({ name: 'empresa', length: 100 })
    Empresa: string;

    @Column({ name: 'numpoliza', length: 100 })
    NumPoliza: string;

    @Column({ name: 'tlfcontacto', length: 9, nullable: true })
    tlfContacto: string;

    @Column({ name: 'prefijo', length: 3, nullable: true, default: '34' })
    prefijo: string;

    @Column({ name: 'precio', type: 'int', nullable: true })
    precio?: number;

    @Column({ name: 'fechavencimiento', type: 'date', nullable: true })
    fechaVencimiento?: Date;
}
