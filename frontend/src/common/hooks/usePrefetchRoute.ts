import { useMemo } from 'react';

import { prefetchRoute } from '../utils/routePrefetch';

/** Загружает маршрут при наведении, фокусе, касании или перед обработкой клика. */
export const usePrefetchRoute = (path: string, enabled = true) => useMemo(() => {
    if (!enabled) return;

    const prefetch = () => { prefetchRoute(path); };

    return {
        onClickCapture: prefetch,
        onFocus: prefetch,
        onMouseEnter: prefetch,
        onTouchStart: prefetch,
    };
}, [
    path,
    enabled,
]);
