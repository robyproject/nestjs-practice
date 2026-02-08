import winston from 'winston';
import 'winston-daily-rotate-file';
import { envConfig } from './env.config';

const jsonFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.errors({ stack: true }),
  winston.format.json(),
);

export function createConfigWinstonLogger() {
  const transports: winston.transport[] = [];

  // WILL ADD LOG TO CONSOLE FOR DEBUGGING IF NOT IN PRODUCTION
  if (envConfig.NODE_ENV !== 'production') {
    transports.push(
      new winston.transports.Console({
        level: envConfig.LOG_LEVEL,
        format: winston.format.combine(
          winston.format.colorize(),
          winston.format.simple(),
        ),
      }),
    );
  }

  // DEFAULT LOG WILL GENERATED IN LOG FILE
  transports.push(
    new winston.transports.DailyRotateFile({
      dirname: envConfig.LOG_DIR,
      filename: '%DATE%.log',
      datePattern: 'YYYY-MM-DD',
      maxSize: '20m',
      maxFiles: '14d',
      level: envConfig.LOG_LEVEL,
      format: jsonFormat,
    }),
  );

  return winston.createLogger({
    level: envConfig.LOG_LEVEL,
    transports,
  });
}
