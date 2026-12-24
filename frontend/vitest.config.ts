import {
    defineConfig,
    mergeConfig,
} from 'vitest/config';

import viteConfig from './vite.config';

// В режиме build тесты используют плагины фронтенда без запуска сервера и проверки типов.
export default mergeConfig(
    viteConfig({
        mode: 'test',
        command: 'build',
    }),
    defineConfig({
        test: {
            globals: true,
            environment: 'jsdom',
            setupFiles: ['./src/common/tests/setupTests.ts'],
            include: ['src/**/*.{spec,test}.{ts,tsx}'],
        },
    }),
);
