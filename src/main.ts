import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './error';
import { ValidationPipe } from '@nestjs/common';
import { ResponseInterceptor } from './response.interceptor';
// import * as cookieParser from 'cookie-parser';
import cookieParser from 'cookie-parser';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // global exception filter
  app.useGlobalFilters(new AllExceptionsFilter());

  // global validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // global response wrapper
  app.useGlobalInterceptors(new ResponseInterceptor());

  // cookie middleware (must be a function call)
  app.use(cookieParser());

  app.enableCors({
  origin: true,
  credentials: true,
});

  // api prefix
  app.setGlobalPrefix('api/v1');

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
