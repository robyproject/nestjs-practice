import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { WinstonloggerService } from 'src/core/logger/logger.service';
import { constantReqIdHeaderKey } from '../constants/req-header.constant';
import { constantLoggerHTTPException } from '../constants/logger.constant';
import path from 'path';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  constructor(private readonly logger: WinstonloggerService) {}

  catch(exception: unknown, host: ArgumentsHost) {
    if (host.getType() !== 'http') {
      return exception;
    }

    const ctx = host.switchToHttp();
    const req = ctx.getRequest<any>();
    const res = ctx.getResponse<any>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;
    const requestId = req.headers?.[constantReqIdHeaderKey];

    this.logger.error(constantLoggerHTTPException, {
      requestId,
      method: req.method,
      path: req.url,
      status,
      exception,
    });

    res.status?.(status);
    res.send?.({
      statusCode: status,
      requestId,
      message:
        exception instanceof HttpException
          ? exception.getResponse()
          : 'Internal Server Error',
    });
  }
}
