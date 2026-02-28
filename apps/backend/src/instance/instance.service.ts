import { Injectable } from '@nestjs/common';

@Injectable()
export class InstanceService {
  instanceInfo(): string {
    return `Hello from Backend Service (instance: ${require('os').hostname()})`;
  }
}
