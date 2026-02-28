import App from '@/App.tsx';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { PrimeReactProvider } from 'primereact/api';
import { BrowserRouter } from 'react-router-dom';
import { configureApiClient } from '@workspace/backend-client';

function AppWrapper() {
  const queryClient = new QueryClient();

  configureApiClient({ baseURL: import.meta.env.VITE_BACKEND_URL });

  return (
    <QueryClientProvider client={queryClient}>
      <PrimeReactProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </PrimeReactProvider>
    </QueryClientProvider>
  );
}

export default AppWrapper;
