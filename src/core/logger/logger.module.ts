import { Module } from '@nestjs/common';
import { WinstonloggerService } from './logger.service';

@Module({
  providers: [WinstonloggerService],
  exports: [WinstonloggerService],
})
export class LoggerModule {}
