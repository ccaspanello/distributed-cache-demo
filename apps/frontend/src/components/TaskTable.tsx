import { useEffect, useState } from 'react';
import { useTaskContext } from '@/context/useTaskContext.ts';
import { ProgressBar } from '@/components/ProgressBar.tsx';

// TODO Export other models in swagger
type TaskState = {
  progress: number;
  status: 'pending' | 'running' | 'completed' | 'error';
};

const TableRow = (props: { taskId: string }) => {
  const { taskId } = props;
  const [data, setData] = useState<TaskState>();
  const { removeTaskId } = useTaskContext();

  useEffect(() => {
    const eventSource = new EventSource(`${import.meta.env.VITE_BACKEND_URL}/task/status/${taskId}`);

    eventSource.onmessage = ({ data: rawData }: MessageEvent<string>) => {
      const taskState = JSON.parse(rawData) as TaskState;

      setData(taskState);

      if (taskState?.status === 'completed') {
        eventSource.close();
        setTimeout(() => {
          removeTaskId(taskId);
        }, 2000);
      }
    };

    let errorCount = 0;
    eventSource.onerror = () => {
      if(++errorCount > 3) {
        setData({ status: 'error', progress: 0 });
        eventSource.close();
        setTimeout(() => {
          removeTaskId(taskId);
        }, 2000);
      }
    };

    return () => {
      eventSource.close();
    };
  }, [taskId, removeTaskId]);

  return (
    <div className="flex flex-col gap-2 p-2 border border-gray-200 m-2">
      <div className="w-[32rem]">TaskId: {taskId}</div>
      <div className="flex items-center  gap-2">
        <div className="w-30">{data?.status.toUpperCase()}</div>
        <ProgressBar progress={data?.progress || 0} />
      </div>
    </div>
  );
};

export const TaskTable = () => {
  const { taskIds } = useTaskContext();
  return (
    <>
      {taskIds.map((taskId) => (
        <TableRow taskId={taskId} />
      ))}
    </>
  );
};
