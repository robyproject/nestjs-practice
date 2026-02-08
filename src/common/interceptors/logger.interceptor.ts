import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';
import { WinstonloggerService } from 'src/core/logger/logger.service';
import { constantReqIdHeaderKey } from '../constants/req-header.constant';
import {
  constantLoggerHTTPReq,
  constantLoggerHTTPRes,
} from '../constants/logger.constant';

@Injectable()
export class LoggerInterceptor implements NestInterceptor {
  constructor(private readonly logger: WinstonloggerService) {}
  intercept(
    context: ExecutionContext,
    next: CallHandler<any>,
  ): Observable<any> | Promise<Observable<any>> {
    if (context.getType() !== 'http') {
      return next.handle();
    }

    const req = context.switchToHttp().getRequest<any>();

    const header = req.headers;
    const requestId = req.headers?.[constantReqIdHeaderKey];
    const method = req.method;
    const url = req.url;

    const start = Date.now();

    this.logger.log(constantLoggerHTTPReq, {
      requestId,
      method,
      url,
    });

    return next.handle().pipe(
      tap(() => {
        const duration = Date.now() - start;

        this.logger.log(constantLoggerHTTPRes, {
          requestId,
          method,
          url,
          duration,
        });
      }),
    );
  }
}
