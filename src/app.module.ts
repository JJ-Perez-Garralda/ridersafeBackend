import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { MotoModule } from './moto/moto.module';
import { ModeloModule } from './modelo/modelo.module';
import { MarcaModule } from './marca/marca.module';
import { SeguroModule } from './seguro/seguro.module';
import { MantenimientoModule } from './mantenimiento/mantenimiento.module';
import { PublicacionModule } from './publicacion/publicacion.module';
import { AwsModule } from './aws/aws.module';
import { RutaModule } from './ruta/ruta.module';
import { AmistadModule } from './amistad/amistad.module';
import { ComentarioModule } from './comentario/comentario.module';
import { MegustaModule } from './megusta/megusta.module';
import { NotificacionModule } from './notificacion/notificacion.module';
import { RutaSolidariaModule } from './ruta-solidaria/ruta-solidaria.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT') || 5432,
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_NAME'),
        ssl: {
          rejectUnauthorized: false,
        },
        autoLoadEntities: true,
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: false, // NOTA: Útil en desarrollo, en producción debería ser false
      }),
    }),
    UserModule,
    MotoModule,
    ModeloModule,
    MarcaModule,
    SeguroModule,
    MantenimientoModule,
    PublicacionModule,
    AwsModule,
    RutaModule,
    AmistadModule,
    ComentarioModule,
    MegustaModule,
    NotificacionModule,
    RutaSolidariaModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
