import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { InstanceService } from './instance.service';

@ApiTags('Instance')
@Controller('/instance')
export class InstanceController {
  constructor(private readonly instanceService: InstanceService) {}

  @Get()
  instanceInfo(): string {
    return this.instanceService.instanceInfo();
  }
}
