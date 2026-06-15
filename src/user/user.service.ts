import { Injectable, UnauthorizedException, InternalServerErrorException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { LoginDto } from './dto/login.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { AwsService } from '../aws/aws.service';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly awsService: AwsService,
  ) { }

  async create(createUserDto: CreateUserDto) {
    try {
      const newUser = this.userRepository.create({
        ...createUserDto,
        nombreUsuario: createUserDto.nombre // TODO: Add custom logic later
      });
      return await this.userRepository.save(newUser);
    } catch (error: any) {
      console.error("DB ERROR:", error);
      throw new InternalServerErrorException(error.message);
    }
  }

  async login(loginDto: LoginDto) {
    const user = await this.userRepository
      .createQueryBuilder('user')
      .addSelect('user.pass')
      .where('user.email = :email', { email: loginDto.email })
      .getOne();

    if (!user) {
      console.log(`Login fallido: No se encontró usuario con el email ${loginDto.email}`);
      throw new UnauthorizedException('Credenciales inválidas');
    }

    console.log(`Intento de login para ${loginDto.email}. DB Password: '${user.pass}', Input Password: '${loginDto.pass}'`);

    if (user.pass.trim() !== loginDto.pass.trim()) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const { pass, ...result } = user;
    return result;
  }

  async findAll() {
    try {
      const users = await this.userRepository.find({
        select: ['idUsuario', 'nombre', 'apellidos', 'nombreUsuario', 'email', 'fotoPerfil', 'kmRecorridos']
      });
      return users;
    } catch (error: any) {
      throw new InternalServerErrorException('Error al obtener los usuarios: ' + error.message);
    }
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    try {
      await this.userRepository.update({ idUsuario: id }, updateUserDto);
      const updatedUser = await this.userRepository.findOneBy({ idUsuario: id });
      if (!updatedUser) {
        throw new InternalServerErrorException('Usuario no encontrado tras actualizar.');
      }
      return updatedUser;
    } catch (error: any) {
      console.error("DB UPDATE ERROR:", error);
      throw new InternalServerErrorException(error.message);
    }
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }

  async updateAvatar(id: number, file: Express.Multer.File) {
    try {
      const url = await this.awsService.uploadFile(file, 'Profile');
      await this.userRepository.update({ idUsuario: id }, { fotoPerfil: url });

      const updatedUser = await this.userRepository.findOneBy({ idUsuario: id });
      return updatedUser;
    } catch (error: any) {
      console.error("AVATAR UPLOAD ERROR:", error);
      throw new InternalServerErrorException(error.message);
    }
  }
}
