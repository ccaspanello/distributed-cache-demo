import { Injectable, MessageEvent } from '@nestjs/common';
import { AppConfigService } from '../app-config/app-config.service';
import { TaskState } from './dto/task-state.dto';
import { map, Observable, Subject } from 'rxjs';

@Injectable()
export class TaskService {
  private tasks = new Map<
    string,
    {
      state: TaskState;
      subject: Subject<any>;
    }
  >();

  constructor(private readonly appConfigService: AppConfigService) {}

  startTask(): string {
    const id = crypto.randomUUID();

    const subject = new Subject();

    this.tasks.set(id, {
      state: { progress: 0, status: 'pending' },
      subject,
    });

    this.runTask(id);

    return id;
  }

  private async runTask(id: string) {
    const task = this.tasks.get(id);
    if (!task) return;

    task.state.status = 'running';

    for (let i = 1; i <= 100; i++) {
      await new Promise((r) => setTimeout(r, 100));

      task.state.progress = i;

      task.subject.next({
        progress: i,
        status: i === 100 ? 'completed' : 'running',
      });
    }

    task.subject.complete();
  }

  getStatusStreamById(id: string): Observable<MessageEvent> {
    const task = this.tasks.get(id);

    if (!task) {
      throw new Error('Task not found');
    }

    return task.subject.asObservable().pipe(
      map((data: TaskState) => ({
        data,
      })),
    );
  }
}
