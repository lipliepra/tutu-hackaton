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
            coverage: {
                provider: 'v8',
                include: ['src/**/*.{ts,tsx}'],
                exclude: ['**/*.d.ts', '**/__tests__/**', '**/*.{spec,test}.{ts,tsx}', 'src/common/tests/**'],
                reporter: ['text-summary', 'html', 'json'],
                thresholds: {
                    statements: 100,
                    branches: 100,
                    functions: 100,
                    lines: 100,
                },
            },
        },
    }),
);
