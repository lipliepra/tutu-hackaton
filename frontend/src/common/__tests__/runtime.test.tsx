import { Suspense } from 'react';
import {
    act,
    render,
    renderHook,
} from '@testing-library/react';

import { useDisableScroll } from '../hooks/useDisableScroll';
import { onCatch } from '../utils/onCatch';
import { retryLazy } from '../utils/retryLazy';
import {
    prefetchRoute,
    registerRoutePrefetch,
} from '../utils/routePrefetch';
import { type TApiResponseError } from '../types/api';

afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    vi.useRealTimers();
});

test('Отмена запроса освобождает контроллер без ошибки, ответ сервера уведомляет пользователя', () => {
    const dispatch = vi.fn();
    const runError = vi.fn(() => ({ type: 'error' }));
    const runFinally = vi.fn();
    const alert = vi.spyOn(window, 'alert').mockImplementation(() => {});
    const handle = onCatch({
        dispatch,
        runError,
        runFinally,
    });

    handle({ code: 'ERR_CANCELED' } as TApiResponseError);
    expect(runError).not.toHaveBeenCalled();
    expect(dispatch).not.toHaveBeenCalled();
    expect(runFinally).toHaveBeenCalledTimes(1);
    handle({
        code: 'ERR_BAD_RESPONSE',
        response: { status: 500 },
    } as TApiResponseError);
    expect(dispatch).toHaveBeenCalledWith({ type: 'error' });
    expect(alert).toHaveBeenCalledWith('ERR_BAD_RESPONSE');
    expect(runFinally).toHaveBeenCalledTimes(2);
});

test('Разрешает прокрутку при закрытии документа и размонтировании', () => {
    const {
        rerender,
        unmount,
    } = renderHook((blocked: boolean) => { useDisableScroll(blocked); }, { initialProps: true });

    expect(document.body).toHaveClass('scroll-hidden');
    rerender(false);
    expect(document.body).not.toHaveClass('scroll-hidden');
    rerender(true);
    unmount();
    expect(document.body).not.toHaveClass('scroll-hidden');
});

test('Предзагрузка повторяется только после сбоя, успешный импорт сохраняется', async () => {
    const load = vi
        .fn()
        .mockRejectedValueOnce(new Error('offline'))
        .mockResolvedValue({ default: () => null });

    const Page = retryLazy(load);
    const path = '/prefetch';
    const prefetch = vi.fn(Page.prefetch);
    registerRoutePrefetch(path, prefetch);
    prefetchRoute(path);
    prefetchRoute(path);
    await expect(Page.prefetch()).rejects.toThrow('offline');
    expect(Page.isLoaded).toBe(false);
    prefetchRoute(path);
    await Page.prefetch();
    prefetchRoute(path);
    expect(Page.isLoaded).toBe(true);
    expect(prefetch).toHaveBeenCalledTimes(2);
    expect(load).toHaveBeenCalledTimes(2);
});

test('Пять неудачных попыток импорта при переходе приводят к перезагрузке', async () => {
    vi.useFakeTimers();
    const reload = vi.fn();
    vi.stubGlobal('location', { reload });
    const load = vi.fn().mockRejectedValue(new Error('offline'));
    const Page = retryLazy(load);
    const view = render(
        <Suspense fallback='Загрузка'>
            <Page />
        </Suspense>,
    );

    await act(async () => {
        await vi.advanceTimersByTimeAsync(4999);
    });
    expect(reload).not.toHaveBeenCalled();
    expect(load).toHaveBeenCalledTimes(5);
    await act(async () => {
        await vi.advanceTimersByTimeAsync(1);
    });
    expect(reload).toHaveBeenCalledTimes(1);
    view.unmount();
});
