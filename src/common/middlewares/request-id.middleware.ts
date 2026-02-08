import { Injectable, NestMiddleware } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { constantReqIdHeaderKey } from '../constants/req-header.constant';

@Injectable()
export class RequestIDMiddleware implements NestMiddleware {
  use(req: any, res: any, next: () => void) {
    const requestId = req.headers?.[constantReqIdHeaderKey] ?? randomUUID();

    //set request-id ke dalam incoming request
    req.headers = {
      ...req.headers,
      [constantReqIdHeaderKey]: requestId,
    };

    // set request id ke response

    if (typeof res.setHeader === 'function') {
      res.setHeader(constantReqIdHeaderKey, requestId);
    } else if (typeof res.header === 'function') {
      res.header(constantReqIdHeaderKey, requestId);
    }

    next();
  }
}
