import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerDocumentOptions, SwaggerModule } from '@nestjs/swagger';
import { writeFileSync } from 'node:fs';

async function generate() {
  const app = await NestFactory.create(AppModule);
  const config = new DocumentBuilder()
    .setTitle('Distributed Cache Demo')
    .setDescription('Distributed Cache Demo API')
    .setVersion('1.0')
    .build();
  const options: SwaggerDocumentOptions = {
    operationIdFactory: (controllerKey: string, methodKey: string) =>
      `${controllerKey.replace('Controller', '')}_${methodKey}`,
  };
  const document = SwaggerModule.createDocument(app, config, options);
  writeFileSync('./swagger.json', JSON.stringify(document, null, 2));
  await app.close();
}
generate().catch((err) => console.error(err));
