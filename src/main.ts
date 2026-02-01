<<<<<<< HEAD
import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { environment } from './environments/environment';

if (environment.production) {
  enableProdMode();
}

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));
=======
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Disable global validation
  app.useGlobalPipes(
    new ValidationPipe({
      disableErrorMessages: true, // Disable error messages (optional)
      transform: false, // Do not transform input into DTOs
      whitelist: false, // Do not automatically strip non-whitelisted properties
      forbidNonWhitelisted: false, // Do not throw errors for non-whitelisted properties
      skipMissingProperties: true, // Skip missing properties
    })
  );

  app.enableCors();

  const config = new DocumentBuilder()
    .setTitle('Hospital Management API')
    .setDescription('API documentation for Hospital Management System')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT || 3000, '0.0.0.0');
}

bootstrap();
>>>>>>> e8f0d9be2dcf2fc54e85049fd0f910b070e747b2
