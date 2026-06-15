import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ruta } from './entities/ruta.entity';
import { CreateRutaDto } from './dto/create-ruta.dto';

@Injectable()
export class RutaService {
    constructor(
        @InjectRepository(Ruta)
        private readonly rutaRepository: Repository<Ruta>,
    ) { }

    async create(createRutaDto: CreateRutaDto): Promise<Ruta> {
        const nuevaRuta = this.rutaRepository.create({
            nombre: createRutaDto.nombre,
            coordenadas: createRutaDto.coordenadas,
            color: createRutaDto.color,
            idUsuario: createRutaDto.idusuario
        });
        return await this.rutaRepository.save(nuevaRuta);
    }

    async findByUser(userId: number): Promise<Ruta[]> {
        const rutas = await this.rutaRepository.find({
            where: { idUsuario: userId },
        });

        if (!rutas || rutas.length === 0) {
            return [];
        }

        return rutas;
    }

    async remove(id: number): Promise<void> {
        const result = await this.rutaRepository.delete(id);
        if (result.affected === 0) {
            throw new NotFoundException(`Ruta con ID ${id} no encontrada`);
        }
    }
}
