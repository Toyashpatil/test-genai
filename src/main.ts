import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe, Logger } from '@nestjs/common';
import * as express from 'express';
import * as path from 'path';

async function bootstrap() {
  const logger = new Logger('Bootstrap');

  const app = await NestFactory.create(AppModule);

  // ===============================
  // Global Validation
  // ===============================
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,           // strips unknown fields
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // ===============================
  // Enable CORS (configure properly later)
  // ===============================
  app.enableCors({
    origin: true, // restrict later to Salesforce domain
    credentials: true,
  });

  // ===============================
  // Static Serving (Local Storage Dev Only)
  // ===============================
  app.use(
    '/static',
    express.static(path.join(process.cwd(), 'static')),
  );

  // ===============================
  // Graceful Shutdown
  // ===============================
  app.enableShutdownHooks();

  const port = process.env.PORT ?? 3000;
  await app.listen(port);

  logger.log(`🚀 Application running on http://localhost:${port}`);
}

bootstrap();