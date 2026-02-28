import { Module } from '@nestjs/common';
import { InstanceModule } from './instance/instance.module';
import { AppConfigModule } from './app-config/app-config.module';
import { TaskModule } from './task/task.module';
import { ValkeyModule } from './valkey/valkey.module';

@Module({
  imports: [AppConfigModule, ValkeyModule, InstanceModule, TaskModule],
})
export class AppModule {}
