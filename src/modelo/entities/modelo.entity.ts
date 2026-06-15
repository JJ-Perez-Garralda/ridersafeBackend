import { Column, Entity, PrimaryGeneratedColumn, Unique, ManyToOne, JoinColumn } from "typeorm";
import { Marca } from "../../marca/entities/marca.entity";

@Entity('modelo')
@Unique(['idMarca', 'nombre'])
export class Modelo {
    @PrimaryGeneratedColumn({ name: 'idmodelo' })
    idModelo: number;

    @Column({ name: 'idmarca', type: 'int' })
    idMarca: number;

    @Column({ length: 80 })
    nombre: string;

    @Column({ type: 'int', nullable: true })
    anio: number;

    @ManyToOne(() => Marca, marca => marca.modelos, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'idmarca' })
    marca: Marca;
}
