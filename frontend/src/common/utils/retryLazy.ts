import type {
    ComponentType,
    LazyExoticComponent,
} from 'react';
import { lazy } from 'react';

import { type TFunc } from '../types/common';

type TPromiseComponent<T = unknown> = Promise<{ default: ComponentType<T> }>;
type TFuncLazyImport<T = unknown> = TFunc<[], TPromiseComponent<T>>;

type TRetryImport = <TProps = unknown>(
    importComponent: TFuncLazyImport<TProps>,
    retriesLeft?: number,
    interval?: number,
) => TPromiseComponent<TProps>;

/** Ленивый компонент с возможностью загрузить модуль до перехода на страницу. */
export type TLazyComponent<T = unknown> = LazyExoticComponent<ComponentType<T>> & {
    /** Запускает импорт или возвращает уже начатую загрузку. */
    prefetch: TFuncLazyImport<T>;
    /** Определяет, нужен ли загрузчик в WithEntry. */
    readonly isLoaded: boolean;
};

type TRetryLazy = <T = unknown>(importComponent: TFuncLazyImport<T>) => TLazyComponent<T>;

const retryImport: TRetryImport = (importComponent, retriesLeft = 5, interval = 1000) => (
    new Promise((resolve, reject) => {
        importComponent()
            .then((component) => {
                resolve(component);
            })
            .catch(() => {
                setTimeout(() => {
                    if (retriesLeft === 1) {
                        location.reload();
                    } else {
                        retryImport(importComponent, retriesLeft - 1, interval).then(resolve, reject);
                    }
                }, interval);
            });
    }));

export const retryLazy: TRetryLazy = <TProps = unknown>(component: TFuncLazyImport<TProps>) => {
    let isLoaded = false;
    let promise: TPromiseComponent<TProps> | undefined;

    const load = () => {
        promise ??= component()
            .then((loaded) => {
                isLoaded = true;

                return loaded;
            })
            .catch((error: unknown) => {
                promise = undefined;
                throw error;
            });

        return promise;
    };

    // Повторные попытки и перезагрузка страницы нужны только при реальном переходе.
    const LazyComponent = lazy(() => retryImport(load)) as TLazyComponent<TProps>;

    LazyComponent.prefetch = load;
    Object.defineProperty(LazyComponent, 'isLoaded', { get: () => isLoaded });

    return LazyComponent;
};
