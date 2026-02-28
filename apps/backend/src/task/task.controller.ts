import { Controller, Param, Post, Sse, MessageEvent } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { TaskService } from './task.service';
import { Observable } from 'rxjs';

@ApiTags('Task')
@Controller('/task')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Post('/start')
  public async startTask(): Promise<string> {
    return this.taskService.startTask();
  }

  @Sse('/status/:taskId')
  public status(@Param('taskId') taskId: string): Observable<MessageEvent> {
    return this.taskService.getStatusStreamById(taskId);
  }
}
