import { type ReactNode } from 'react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { configureStore } from '@reduxjs/toolkit';
import {
    act,
    cleanup,
    fireEvent,
    render,
    screen,
} from '@testing-library/react';
import { type AxiosResponse } from 'axios';

import { API_CONTROLLER } from '../../api/controller';
import { getTripParams } from '../../modules/dashboard/getTripParams';
import {
    DASHBOARD_INITIAL_STATE,
    dashboardSlice,
} from '../../modules/dashboard/redux/dashboardSlice';
import {
    eventReducers,
    setEvent,
    setEventSource,
    setEventStatus,
    setPlanParams,
} from '../../pages/event/redux/reducers';
import { type IEventResult } from '../../pages/event/types';
import { eventsReducers } from '../../pages/events/redux/reducers';
import { mainReducers } from '../../pages/main/redux/reducers';
import { tripsReducers } from '../../pages/trips/redux/reducers';
import {
    concert,
    source,
} from './fixtures';
import { RuntimeStatuses } from '../enums/statuses';
import { type IResponseData } from '../types/api';

/** Отдельное хранилище с настоящими редьюсерами страниц для тестов без переходов. */
export const createTestStore = () =>
    configureStore({ reducer: {
        dashboard: dashboardSlice.reducer,
        event: eventReducers,
        events: eventsReducers,
        main: mainReducers,
        trips: tripsReducers,
    } });

/** Карточка после успешного расчёта поездки. */
export const prepareEvent = (data: IEventResult = concert) => {
    const store = createTestStore();
    store.dispatch(setEventSource(source));
    store.dispatch(setPlanParams(getTripParams(DASHBOARD_INITIAL_STATE)));
    store.dispatch(setEvent(data));
    store.dispatch(setEventStatus(RuntimeStatuses.Ready));

    return store;
};

export const renderWithStore = (content: ReactNode, store = createTestStore()) => {
    const view = render(
        <Provider store={store}>
            <MemoryRouter>{content}</MemoryRouter>
        </Provider>,
    );

    return {
        ...view,
        store,
    };
};

export const response = <T,>(result?: T) =>
    ({ data: {
        status: 'success',
        message: null,
        result,
    } }) as AxiosResponse<IResponseData<T>>;

/** Подменяем только HTTP-запросы. Обработку ответа выполняют экшены приложения. */
export const mockApi = () => ({
    get: vi.spyOn(API_CONTROLLER, 'get').mockResolvedValue(response()),
    post: vi.spyOn(API_CONTROLLER, 'post').mockResolvedValue(response()),
    put: vi.spyOn(API_CONTROLLER, 'put').mockResolvedValue(response()),
    remove: vi.spyOn(API_CONTROLLER, 'delete').mockResolvedValue(response()),
});

export const button = (name: string | RegExp) => screen.getByRole('button', { name });

export const link = (name: string | RegExp) => screen.getByRole('link', { name });

export const click = (target: HTMLElement | string | RegExp) =>
    act(async () => {
        fireEvent.click(target instanceof HTMLElement
            ? target
            : button(target));
    });

export const change = (name: string | RegExp, value: string) => {
    fireEvent.change(screen.getByLabelText(name), { target: { value } });
};

export const textOnPage = () => document.body.textContent?.replace(/\s+/gu, ' ');

export const settle = async () => {
    await act(async () => {});
};

// jsdom не реализует прокрутку и управление нативным диалогом.
beforeEach(() => {
    Object.assign(HTMLDialogElement.prototype, {
        showModal(this: HTMLDialogElement) {
            this.open = true;
        },
        close(this: HTMLDialogElement) {
            this.open = false;
        },
    });
    vi.stubGlobal('scrollTo', vi.fn());
    Object.assign(HTMLElement.prototype, {
        scrollIntoView: vi.fn(),
        scrollBy: vi.fn(),
    });
});

afterEach(() => {
    cleanup();
    Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal');
    Reflect.deleteProperty(HTMLDialogElement.prototype, 'close');
    Reflect.deleteProperty(HTMLElement.prototype, 'scrollIntoView');
    Reflect.deleteProperty(HTMLElement.prototype, 'scrollBy');
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    vi.useRealTimers();
});
