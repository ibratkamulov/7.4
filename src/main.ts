import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AllExceptionFilter } from './filter/all_exception_filter';
import { MyLogger } from './logging/custom_logger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: new MyLogger()
  });
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true
  }))
  const config = new DocumentBuilder()
    .setTitle('Medium')
    .setDescription('Medium clone')
    .setVersion('1.0')
    .addBearerAuth({
      type: 'http',
      scheme: 'bearer',
      bearerFormat: 'JWT'
    })
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);

  app.useGlobalFilters(new AllExceptionFilter())

  await app.listen(process.env.PORT ?? 3000, () => {
    console.log("server ishladi: " + 3000);
  });
}
bootstrap();
