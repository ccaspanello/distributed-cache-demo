import { useState, useCallback, type PropsWithChildren } from 'react';
import { TaskContext } from './useTaskContext';

export const TaskProvider = (props: PropsWithChildren) => {
  const [taskIds, setTaskIds] = useState<string[]>([]);
  const addTaskId = useCallback((id: string) => {
    setTaskIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const removeTaskId = useCallback((id: string) => {
    setTaskIds((prev) => prev.filter((taskId) => taskId !== id));
  }, []);

  const clearTaskIds = useCallback(() => {
    setTaskIds([]);
  }, []);

  return (
    <TaskContext.Provider value={{ taskIds, addTaskId, removeTaskId, clearTaskIds }}>
      {props.children}
    </TaskContext.Provider>
  );
};
