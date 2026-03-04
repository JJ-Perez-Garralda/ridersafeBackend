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
        synchronize: false, // NOTA: Útil en desarrollo, en producción debería ser false
      }),
    }),
    UserModule,
    MotoModule,
    ModeloModule,
    MarcaModule,
    SeguroModule,
    MantenimientoModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
