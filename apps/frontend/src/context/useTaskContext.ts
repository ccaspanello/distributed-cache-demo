import { createContext, useContext } from 'react';

export interface TaskContextType {
  taskIds: string[];
  addTaskId: (id: string) => void;
  removeTaskId: (id: string) => void;
  clearTaskIds: () => void;
}

export const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const useTaskContext = (): TaskContextType => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within a TaskProvider');
  }
  return context;
};
