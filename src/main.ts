import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common'; // <--- Importar esto
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.enableCors(); 
  
  // ⬇️ ESTA LÍNEA ES LA QUE ACTIVA LOS DTOs ⬇️
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // Elimina propiedades que no estén en el DTO
    forbidNonWhitelisted: true, // Lanza error si envían datos basura extra
  }));

  // Configuración de Swagger (Requisito del PDF)
  const config = new DocumentBuilder()
    .setTitle('API Dinobox')
    .setDescription('Documentación de API Encomiendas')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
}
bootstrap();