import { Column, Entity, PrimaryGeneratedColumn, Unique } from "typeorm";

@Entity('marca')
@Unique(['nombre'])
export class Marca {
    @PrimaryGeneratedColumn()
    idMarca: number;

    @Column({ length: 80 })
    nombre: string;
}
