// Asegurar que `globalThis.crypto` esté disponible en Node 18
// Algunas dependencias (p. ej. TypeORM/Nest internals) esperan la Web Crypto API.
if (typeof (globalThis as any).crypto === 'undefined') {
  // eslint-disable-next-line @typescript-eslint/no-var-requires, @typescript-eslint/no-unsafe-assignment
  (globalThis as any).crypto = require('crypto');
}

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
