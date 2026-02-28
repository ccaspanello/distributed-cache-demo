import { useTaskStartTask } from '@workspace/backend-client';
import { Button } from 'primereact/button';
import { useTaskContext } from '@/context/useTaskContext.ts';

export const TaskActionBar = () => {
  const { mutate: startTask } = useTaskStartTask();
  const { taskIds, addTaskId } = useTaskContext();
  const doStartTask = () => {
    startTask(undefined, { onSuccess: (data) => addTaskId(data) });
  };

  return (
    <div className="flex gap-2">
      <Button label="Start Process" onClick={doStartTask} disabled={taskIds.length >= 6} />
    </div>
  );
};
