import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  // Avvia l'app con server HTTP
  const app = await NestFactory.create(AppModule);

  // Imposta porta dal .env o default 3000
  const port = process.env.PORT ?? 3000;
  await app.listen(port);

  console.log(`Server NestJS in ascolto su http://localhost:${port}`);
}

bootstrap();
