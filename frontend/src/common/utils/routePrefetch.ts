import { type TFunc } from '../types/common';

/** Загрузчик кода страницы, привязанный к пути в роутере. */
type TPrefetch = TFunc<[], Promise<unknown>>;

const registry = new Map<string, TPrefetch>();

/** Связывает путь с загрузчиком на уровне приложения. */
export const registerRoutePrefetch = (path: string, prefetch: TPrefetch): void => {
    registry.set(path, prefetch);
};

/** Запускает предзагрузку один раз, позволяя повторить её после ошибки сети. */
export const prefetchRoute = (path: string): void => {
    const prefetch = registry.get(path);

    if (!prefetch) return;

    registry.delete(path);
    prefetch().catch(() => { registry.set(path, prefetch); });
};
