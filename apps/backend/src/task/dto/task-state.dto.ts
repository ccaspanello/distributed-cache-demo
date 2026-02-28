export type Status = 'pending' | 'in-progress' | 'completed' | 'failed';

export class TaskState {
  progress: number;
  status: 'pending' | 'running' | 'completed' | 'error';
}
