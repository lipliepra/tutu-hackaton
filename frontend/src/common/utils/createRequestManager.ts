/** В каждом Redux-сторе оставляет активным только последний запрос одного вида. */
export const createRequestManager = <S>() => {
    const active = new WeakMap<() => S, AbortController>();

    const abort = (getState: () => S) => {
        active.get(getState)?.abort();
        active.delete(getState);
    };

    const start = (getState: () => S) => {
        abort(getState);

        const controller = new AbortController();

        active.set(getState, controller);

        return {
            signal: controller.signal,
            runFinally: () => {
                if (active.get(getState) === controller) active.delete(getState);
            },
        };
    };

    return {
        start,
        abort,
    };
};
