# Distributed Cache Demo

This is a simple demo of a distributed cache using Valkey GLIDE. The demo consists of two parts: a producer that
generates random data and stores it in the cache, and a consumer that retrieves the data from the cache and displays it.

## The Problem Demo

1. Checkout `the-problem` branch and run:
    1. `pnpm install`
    2. `pnpm build`
    3. `pnpm start:backend`
    4. `pnpm start:frontend`
2. Go to http://localhost:5173/ and click 'Start Process' (some will ERROR)
3. Notice in the Docker logs it will hit different instances of the backend and sometimes error since it cannot find
   the task in that instance's local map.

## Distributed Cache Demo

1. Checkout `main` branch and run:
    1. `pnpm install`
    2. `pnpm build`
    3. `pnpm start:backend`
    4. `pnpm start:frontend`
2. Go to http://localhost:5173/ and click 'Start Process' (none will ERROR)

3. Notice in the Docker logs it will hit different instances of the backend and sometimes not error since it is using
   the distributed cache instead of the local map.
