// orval.config.ts
import { defineConfig } from 'orval';

export default defineConfig({
  api: {
    input: '../../apps/backend/swagger.json',
    output: {
      mode: 'single',
      clean: true,
      prettier: true,
      client: 'react-query',
      httpClient: 'axios',
      schemas: './src/generated/api/models',
      target: './src/generated/api/api-service.ts',
      override: {
        mutator: {
          path: './src/api/axios-instance.ts',
          name: 'axiosInstance',
        },
      },
    },
    hooks: {
      afterAllFilesWrite: 'eslint --fix ./src/generated/api/*',
    },
  },
});
