import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Publicacion } from './entities/publicacion.entity';
import { Archivo } from './entities/archivo.entity';
import { CreatePublicacionDto } from './dto/create-publicacion.dto';
import { AwsService } from '../aws/aws.service';

@Injectable()
export class PublicacionService {
    constructor(
        @InjectRepository(Publicacion)
        private readonly publicacionRepo: Repository<Publicacion>,
        @InjectRepository(Archivo)
        private readonly archivoRepo: Repository<Archivo>,
        private readonly awsService: AwsService,
    ) { }

    async create(createPublicacionDto: CreatePublicacionDto, file?: Express.Multer.File) {
        try {
            // 1. Save Publicacion
            const newPost = this.publicacionRepo.create({
                idUsuario: typeof createPublicacionDto.idusuario === 'string'
                    ? parseInt(createPublicacionDto.idusuario)
                    : createPublicacionDto.idusuario,
                texto: createPublicacionDto.texto,
                postPrivado: String(createPublicacionDto.postprivado) === 'true' || createPublicacionDto.postprivado === true
            });
            const savedPost = await this.publicacionRepo.save(newPost);

            // 2. Save Archivo if file provided or imageUrl fallback
            let finalImageUrl = createPublicacionDto.imageUrl;
            if (file) {
                finalImageUrl = await this.awsService.uploadFile(file, 'Publicaciones');
            }

            if (finalImageUrl) {
                const newArchivo = this.archivoRepo.create({
                    idPublicacion: savedPost.idPublicacion,
                    ruta: finalImageUrl,
                    tipo: 1
                });
                await this.archivoRepo.save(newArchivo);
            }

            return this.publicacionRepo.findOne({
                where: { idPublicacion: savedPost.idPublicacion },
                relations: ['archivos']
            });
        } catch (err: any) {
            console.error(err);
            throw new InternalServerErrorException(err.message);
        }
    }

    async findOne(idPublicacion: number) {
        return this.publicacionRepo.findOne({
            where: { idPublicacion },
            relations: ['usuario']
        });
    }

    async getPostsByUser(idUsuario: number) {
        return this.publicacionRepo.find({
            where: { idUsuario },
            relations: ['archivos', 'usuario'], // join nested entities
            order: { idPublicacion: 'DESC' } // newest first
        });
    }

    async remove(idPublicacion: number) {
        // Borrar dependencias primero para evitar errores de Foreign Key
        await this.publicacionRepo.query(`DELETE FROM megusta WHERE idpublicacion = $1`, [idPublicacion]);
        await this.publicacionRepo.query(`DELETE FROM comentario WHERE idpublicacion = $1`, [idPublicacion]);
        await this.publicacionRepo.query(`DELETE FROM archivo WHERE idpublicacion = $1`, [idPublicacion]);
        
        // Borrar la publicación principal
        return this.publicacionRepo.delete(idPublicacion);
    }
}
