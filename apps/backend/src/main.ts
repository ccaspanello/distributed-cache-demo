import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerDocumentOptions, SwaggerModule } from '@nestjs/swagger';
import { INestApplication } from '@nestjs/common';
import { writeFileSync } from 'node:fs';
import { TaskState } from './task/dto/task-state.dto';

const setupSwagger = (app: INestApplication) => {
  const config = new DocumentBuilder()
    .setTitle('Distributed Cache Demo')
    .setDescription('Distributed Cache Demo API')
    .setVersion('1.0')
    .build();

  const options: SwaggerDocumentOptions = {
    operationIdFactory: (controllerKey: string, methodKey: string) =>
      // Simplifies the operation ID by removing 'Controller' from the controller name
      `${controllerKey.replace('Controller', '')}_${methodKey}`,
    extraModels: [TaskState],
  };

  const documentFactory = () => SwaggerModule.createDocument(app, config, options);

  const document = SwaggerModule.createDocument(app, config, options);
  writeFileSync('./swagger.json', JSON.stringify(document, null, 2));

  SwaggerModule.setup('api', app, documentFactory);
};

const setupCors = (app: INestApplication) => {
  app.enableCors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  });
};

const setupLoggingMiddleware = (app: INestApplication) => {
  app.use((req, res, next) => {
    console.log(`${require('os').hostname()} - ${req.method} ${req.url}`);
    next();
  });
};

const bootstrap = async () => {
  const app = await NestFactory.create(AppModule);
  setupSwagger(app);
  setupCors(app);
  setupLoggingMiddleware(app);
  await app.listen(process.env.PORT ?? 3000);
};

bootstrap().catch((err) => console.log(err));
