import { Injectable, MessageEvent } from '@nestjs/common';
import { ValkeyService } from '../valkey/valkey.service';
import { TaskState } from './dto/task-state.dto';
import { map, Observable, Subject } from 'rxjs';

const TASK_KEY_PREFIX = 'task:';
const TASK_CHANNEL_SUFFIX = ':updates';

@Injectable()
export class TaskService {
  constructor(private readonly valkeyService: ValkeyService) {}

  async startTask(): Promise<string> {
    const id = crypto.randomUUID();

    const state: TaskState = { progress: 0, status: 'pending' };

    // Store initial state in Valkey
    await this.valkeyService.set(this.taskKey(id), JSON.stringify(state));

    // Kick of Task
    this.runTask(id).catch((err) => console.error(`Task ${id} failed to run:`, err));

    // Return task ID to client
    return id;
  }

  private taskKey(id: string): string {
    return `${TASK_KEY_PREFIX}${id}`;
  }

  private taskChannel(id: string): string {
    return `${TASK_KEY_PREFIX}${id}${TASK_CHANNEL_SUFFIX}`;
  }

  private async runTask(id: string) {
    const key = this.taskKey(id);
    const stateJson = await this.valkeyService.get(key);
    if (!stateJson) return;

    const channel = this.taskChannel(id);

    await this.valkeyService.set(key, JSON.stringify({ progress: 0, status: 'running' as const }));
    await this.valkeyService.publish(channel, JSON.stringify({ progress: 0, status: 'running' }));

    for (let i = 1; i <= 100; i++) {
      await new Promise((r) => setTimeout(r, 100));

      const state: TaskState = {
        progress: i,
        status: (i === 100 ? 'completed' : 'running') as TaskState['status'],
      };

      await this.valkeyService.set(key, JSON.stringify(state));
      await this.valkeyService.publish(channel, JSON.stringify(state));
    }
  }

  getStatusStreamById(id: string): Observable<MessageEvent> {
    const subject = new Subject<TaskState>();
    const key = this.taskKey(id);

    const handler = (message: string) => {
      try {
        const state = JSON.parse(message) as TaskState;
        subject.next(state);
        if (state.status === 'completed') {
          subject.complete();
          this.valkeyService.unregisterHandler(id);
        }
      } catch {
        // ignore parse errors
      }
    };

    this.valkeyService.registerHandler(id, handler);

    this.valkeyService
      .get(key)
      .then((stateJson) => {
        if (!stateJson) {
          subject.error(new Error('Task not found'));
          this.valkeyService.unregisterHandler(id);
          return;
        }

        const state = JSON.parse(stateJson) as TaskState;
        subject.next(state);

        if (state.status === 'completed') {
          subject.complete();
          this.valkeyService.unregisterHandler(id);
        }
      })
      .catch((err) => {
        subject.error(err);
        this.valkeyService.unregisterHandler(id);
      });

    return subject.asObservable().pipe(
      map(
        (data: TaskState): MessageEvent =>
          ({
            data,
          }) as MessageEvent,
      ),
    );
  }
}
