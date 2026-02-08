import { Injectable } from '@nestjs/common';

@Injectable()
export class HealthService {
  async healthCheck(): Promise<object> {
    return { status: 'ok' };
  }
}
