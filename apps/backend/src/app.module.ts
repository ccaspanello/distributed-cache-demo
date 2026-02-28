import { Module } from '@nestjs/common';
import { InstanceModule } from './instance/instance.module';
import { AppConfigModule } from './app-config/app-config.module';
import { TaskModule } from './task/task.module';

@Module({
  imports: [AppConfigModule, InstanceModule, TaskModule],
})
export class AppModule {}
