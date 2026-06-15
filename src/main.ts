import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  const port = process.env.PORT ?? 3000;
  await app.listen(port, '0.0.0.0');
  // Log para confirmar dirección de escucha
  // eslint-disable-next-line no-console
  console.log(`Server listening on 0.0.0.0:${port}`);
}
bootstrap();
