import { Injectable } from '@nestjs/common';
import { AppLoggerType } from './logger.types';
import { createConfigWinstonLogger } from 'src/configs/logger.config';

@Injectable()
export class WinstonloggerService implements AppLoggerType {
  private readonly logger = createConfigWinstonLogger();

  log(message: string, meta?: unknown): void {
    this.logger.info(message, meta);
  }

  warn(message: string, meta?: unknown): void {
    this.logger.warn(message, meta);
  }

  error(message: string, meta?: unknown): void {
    this.logger.error(message, meta);
  }

  debug(message: string, meta?: unknown): void {
    this.logger.debug(message, meta);
  }
}
