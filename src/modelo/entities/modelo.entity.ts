import { Column, Entity, PrimaryGeneratedColumn, Unique } from "typeorm";

@Entity('modelo')
@Unique(['nombre'])
export class Modelo {
    @PrimaryGeneratedColumn()
    idModelo: number;

    @Column({ type: 'int' })
    idMarca: number;

    @Column({ length: 80 })
    nombre: string;
}
