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
