import { Column, Entity, PrimaryGeneratedColumn, Unique, ManyToOne, JoinColumn } from "typeorm";
import { User } from "../../user/entities/user.entity";
import { Modelo } from "../../modelo/entities/modelo.entity";
import { Seguro } from "../../seguro/entities/seguro.entity";

@Entity('moto')
@Unique(['matricula'])
export class Moto {
    @PrimaryGeneratedColumn({ name: 'idmoto' })
    idMoto: number;

    @Column({ name: 'idusuario', type: 'int' })
    idUsuario: number;

    @Column({ name: 'idmodelo', type: 'int' })
    idModelo: number;

    @Column({ name: 'idseguro', type: 'int', nullable: true })
    idSeguro?: number;

    @Column({ length: 8, nullable: true })
    matricula?: string;

    @Column({ length: 150, nullable: true })
    nombre?: string;

    @Column({ length: 500, nullable: true })
    descripcion?: string;

    @Column({ length: 1024, nullable: true })
    foto?: string;

    @Column({ type: 'int', nullable: true })
    kilometros?: number;

    @Column({ name: 'kmsiguientemantenimiento', type: 'int', nullable: true })
    kmSiguienteMantenimiento?: number;

    @Column({ name: 'kmaceite', type: 'int', nullable: true })
    kmAceite?: number;

    @Column({ name: 'kmfiltros', type: 'int', nullable: true })
    kmFiltros?: number;

    @Column({ name: 'kmcadena', type: 'int', nullable: true })
    kmCadena?: number;

    @ManyToOne(() => User, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'idusuario' })
    usuario: User;

    @ManyToOne(() => Modelo, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'idmodelo' })
    modelo: Modelo;

    @ManyToOne(() => Seguro, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'idseguro' })
    seguro?: Seguro;

    @Column({ name: 'esprincipal', type: 'boolean', default: false })
    esPrincipal: boolean;
}
