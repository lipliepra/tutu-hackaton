import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type {
    OutputAsset,
    OutputBundle,
} from 'rollup';
import type { Plugin } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FONTS_DIR = path.resolve(__dirname, '../src/common/assets/fonts');
const MARKER = '<!-- early-fonts -->';
const DEV_CSS_PATH = '/@early-fonts/font-faces.css';
const DEV_FONT_PREFIX = '/src/common/assets/fonts';

interface IFontFace {
    woff2: string;
    family: string;
    weight: string;
}

const FONT_FACES: IFontFace[] = [
    {
        woff2: 'Inter/InterVariable.woff2',
        family: 'Inter',
        weight: '100 900',
    },
];

const shortHash = (data: Buffer | string): string => (
    createHash('sha256').update(data).digest('hex').slice(0, 8)
);

const toPosix = (fileName: string): string => fileName.split(path.sep).join('/');

/** Формирует @font-face с абсолютными URL файлов WOFF2. */
const buildCss = (urlByRel: Map<string, string>): string => {
    const blocks = FONT_FACES.map((face) => {
        const woff2Url = urlByRel.get(face.woff2);

        if (!woff2Url) {
            throw new Error(`early-fonts: missing url for ${face.woff2}`);
        }

        return [
            '@font-face {',
            `    font-family: '${face.family}';`,
            `    src: url('${woff2Url}') format('woff2');`,
            `    font-weight: ${face.weight};`,
            '    font-style: normal;',
            '    font-display: swap;',
            '}',
        ].join('\n');
    });

    return `${blocks.join('\n\n')}\n`;
};

const devUrlMap = (): Map<string, string> => {
    const map = new Map<string, string>();

    for (const face of FONT_FACES) {
        map.set(face.woff2, `${DEV_FONT_PREFIX}/${face.woff2}`);
    }

    return map;
};

const injectTags = (html: string, tags: string): string => {
    if (!html.includes(MARKER)) {
        throw new Error(`early-fonts: marker "${MARKER}" not found in index.html`);
    }

    return html.replace(MARKER, tags);
};

const htmlTags = (woff2Hrefs: string[], cssHref: string): string => {
    const preloads = woff2Hrefs.map((href) => [
        '    <link',
        "        rel='preload'",
        `        href='${href}'`,
        "        as='font'",
        "        type='font/woff2'",
        '        crossorigin',
        '    />',
    ].join('\n')).join('\n');

    const stylesheet = [
        '    <link',
        "        rel='stylesheet'",
        `        href='${cssHref}'`,
        '    />',
    ].join('\n');

    return `${preloads}\n${stylesheet}`;
};

const patchHtmlInBundle = (bundle: OutputBundle, tags: string): void => {
    let patched = 0;

    for (const output of Object.values(bundle)) {
        if (output.type !== 'asset') {
            continue;
        }

        const asset = output as OutputAsset;

        if (!asset.fileName.endsWith('.html')) {
            continue;
        }

        const source = typeof asset.source === 'string'
            ? asset.source
            : Buffer.from(asset.source).toString('utf8');

        if (!source.includes(MARKER)) {
            continue;
        }

        asset.source = injectTags(source, tags);
        patched += 1;
    }

    if (patched === 0) {
        throw new Error('early-fonts: index.html with marker not found in bundle');
    }
};

/** Добавляет предзагрузку шрифта и его CSS в HTML для разработки и сборки. */
export const earlyFontsContentHashPlugin = (): Plugin => {
    let isBuild = false;

    return {
        name: 'early-fonts-contenthash',
        enforce: 'post',
        configResolved(config) {
            isBuild = config.command === 'build';
        },
        configureServer(server) {
            server.middlewares.use((req, res, next) => {
                const url = req.url?.split('?')[0];

                if (url !== DEV_CSS_PATH) {
                    next();

                    return;
                }

                res.setHeader('Content-Type', 'text/css; charset=utf-8');
                res.setHeader('Cache-Control', 'no-cache');
                res.end(buildCss(devUrlMap()));
            });
        },
        transformIndexHtml: {
            order: 'pre',
            handler(html) {
                if (isBuild) {
                    return html;
                }

                const woff2Hrefs = FONT_FACES.map((face) => `${DEV_FONT_PREFIX}/${face.woff2}`);

                return injectTags(html, htmlTags(woff2Hrefs, DEV_CSS_PATH));
            },
        },
        generateBundle(_options, bundle) {
            if (!isBuild) {
                return;
            }

            const urlByRel = new Map<string, string>();

            for (const face of FONT_FACES) {
                const woff2Buf = fs.readFileSync(path.join(FONTS_DIR, face.woff2));
                const woff2Base = path.basename(face.woff2, '.woff2');
                const woff2File = toPosix(path.join('assets', `${woff2Base}-${shortHash(woff2Buf)}.woff2`));

                this.emitFile({
                    type: 'asset',
                    fileName: woff2File,
                    source: woff2Buf,
                });
                urlByRel.set(face.woff2, `/${woff2File}`);
            }

            const css = buildCss(urlByRel);
            const cssFile = toPosix(path.join('assets', `font-faces-${shortHash(css)}.css`));

            this.emitFile({
                type: 'asset',
                fileName: cssFile,
                source: css,
            });

            const tags = htmlTags(
                FONT_FACES.map((face) => urlByRel.get(face.woff2)!),
                `/${cssFile}`,
            );

            patchHtmlInBundle(bundle, tags);
        },
    };
};
