import { Menubar } from 'primereact/menubar';
import { Card } from 'primereact/card';
import { useInstanceInstanceInfo } from '@workspace/backend-client';
import { TaskProvider } from '@/context/TaskContext.tsx';
import { TaskActionBar } from '@/components/TaskActionBar.tsx';
import { TaskTable } from '@/components/TaskTable.tsx';

function App() {
  const { data } = useInstanceInstanceInfo();

  return (
    <>
      <Menubar start={<div className="text-2xl">Distributed Cache Example</div>} />

      <div className="p-4">
        <div className="text-lg">{data}</div>
        <TaskProvider>
          <Card title="Process Runner">
            <TaskActionBar />
            <TaskTable />
          </Card>
        </TaskProvider>
      </div>
    </>
  );
}

export default App;
