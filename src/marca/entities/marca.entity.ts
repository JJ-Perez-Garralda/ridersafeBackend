import { Column, Entity, PrimaryGeneratedColumn, Unique, OneToMany } from "typeorm";
import { Modelo } from "../../modelo/entities/modelo.entity";

@Entity('marca')
@Unique(['nombre'])
export class Marca {
    @PrimaryGeneratedColumn({ name: 'idmarca' })
    idMarca: number;

    @Column({ length: 80 })
    nombre: string;

    @OneToMany(() => Modelo, modelo => modelo.marca)
    modelos: Modelo[];
}
