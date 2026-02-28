import { Injectable } from '@nestjs/common';

@Injectable()
export class AppConfigService {
  get valkeyHost(): string {
    return process.env.VALKEY_HOST ?? 'localhost';
  }

  get valkeyPort(): number {
    return parseInt(process.env.VALKEY_PORT ?? '6379', 10);
  }

  get valkeyUseTLS(): boolean {
    return process.env.VALKEY_USE_TLS === 'true';
  }
}
