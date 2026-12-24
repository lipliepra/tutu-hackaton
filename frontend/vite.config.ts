import react from '@vitejs/plugin-react';
import {
    defineConfig,
    loadEnv,
    type PluginOption,
} from 'vite';
import checker from 'vite-plugin-checker';
import svgr from 'vite-plugin-svgr';

import { earlyFontsContentHashPlugin } from './vite/early-fonts.plugin';

export default defineConfig(({
    mode,
    command,
}) => {
    const isDevelopmentMode = mode === 'development';
    const { API_PROXY_TARGET: apiProxyTarget } = loadEnv(mode, process.cwd(), 'API_PROXY_TARGET');

    const plugins: PluginOption[] = [
        earlyFontsContentHashPlugin(),
        react(),
        svgr({
            include: '**/*.svg',
            svgrOptions: { exportType: 'default' },
        }),
    ];

    if (command === 'serve') {
        plugins.push(checker({
            typescript: true,
            eslint: {
                lintCommand: 'eslint ./src --ext .ts,.tsx',
                useFlatConfig: false,
            },
        }));
    }

    return {
        plugins,
        css: {
            modules: {
                localsConvention: 'camelCase',
                generateScopedName: isDevelopmentMode
                    ? '[path][name]__[local]'
                    : '[hash:base64:8]',
            },
        },
        server: {
            port: 3001,
            proxy: apiProxyTarget
                ? { '/api': { target: apiProxyTarget, changeOrigin: true } }
                : undefined,
            fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**'] },
            host: 'localhost',
            open: false,
            watch: { ignored: ['**/build/**'] },
        },
        build: {
            outDir: 'build',
            emptyOutDir: true,
            // Минифицируем готовый CSS, сохраняя имена классов из css.modules.
            cssMinify: 'lightningcss',
            sourcemap: isDevelopmentMode ? true : 'hidden',
            rollupOptions: {
                output: {
                    manualChunks(id) {
                        if (!id.includes('node_modules')) return undefined;

                        if (/node_modules\/(react|react-dom|react-router|scheduler)\//.test(id)) {
                            return 'vendor-react';
                        }

                        if (/node_modules\/(@reduxjs|react-redux|redux|redux-thunk|reselect|immer)\//.test(id)) {
                            return 'vendor-redux';
                        }

                        if (id.includes('node_modules/axios/')) {
                            return 'vendor-axios';
                        }

                        return undefined;
                    },
                },
            },
        },
    };
});
