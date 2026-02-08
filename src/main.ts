import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { WinstonloggerService } from './core/logger/logger.service';
import { LoggerInterceptor } from './common/interceptors/logger.interceptor';
import { HttpExceptionFilter } from './common/filters/http_exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });

  // STARTING LOGGER SERVICE
  const logger = app.get(WinstonloggerService);
  logger.log('APPLICATION START BOOTSTRAPPING');

  // INJECTING CUSTOM INTERCEPTOR
  app.useGlobalInterceptors(app.get(LoggerInterceptor));

  // INJECTING CUSTOM HTTP EXCEPTION FILTER
  app.useGlobalFilters(app.get(HttpExceptionFilter));

  await app.listen(process.env.PORT ?? 3000);
  logger.log('APPLICATION RUNNING ON PORT 3000');
}
bootstrap();
