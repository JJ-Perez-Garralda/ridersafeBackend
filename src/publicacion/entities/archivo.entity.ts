import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from "typeorm";
import { Publicacion } from "./publicacion.entity";

@Entity('archivo')
export class Archivo {
    @PrimaryGeneratedColumn({ name: 'idarchivo' })
    idArchivo: number;

    @Column({ name: 'idpublicacion', type: 'int' })
    idPublicacion: number;

    @Column({ name: 'tipo', type: 'int', default: 1 })
    tipo: number;

    @Column({ name: 'ruta', length: 2048 })
    ruta: string;

    @ManyToOne(() => Publicacion, pub => pub.archivos, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'idpublicacion' })
    publicacion: Publicacion;
}
