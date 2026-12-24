import {
    act,
    screen,
} from '@testing-library/react';

import {
    concert,
    request,
    transfer,
} from '../../../common/tests/fixtures';
import {
    button,
    click,
    prepareEvent,
    renderWithStore,
    textOnPage,
} from '../../../common/tests/store';
import {
    DASHBOARD_INITIAL_STATE,
    dashboardSlice,
} from '../../../modules/dashboard/redux/dashboardSlice';
import { TransferOption } from '../components/Booking/TransferOption';
import { EventPlanner } from '../components/EventPlanner';
import { TransferRequest } from '../components/TransferRequest';
import { TransferConditions } from '../components/TransferRequest/TransferConditions';
import {
    setCheckingTransfer,
    setPanel,
    setSelection,
    setTransferCity,
} from '../redux/reducers';
import { getTransferToggleLabel } from '../utils/getTransferToggleLabel';

test('После отказа перевозчика остаётся регулярный вариант, сбор закрыт', () => {
    const store = prepareEvent({
        ...concert,
        groupTransfer: {
            ...transfer,
            status: 'declined',
        },
    });

    renderWithStore(
        <div>
            <TransferOption />

            <TransferRequest />
        </div>,
        store,
    );
    expect(button(/Перевозчик отказал/)).toBeDisabled();
    expect(screen.getByText('Перевозчик не подтвердил трансфер')).toBeVisible();
    expect(screen.queryByRole('button', { name: 'Присоединиться' })).toBeNull();
});

test('После подтверждения показывает тариф и принятую заявку отдельно от покупки', async () => {
    const confirmed = {
        ...transfer,
        status: 'confirmed',
        price: 1200,
    } as const;

    expect(getTransferToggleLabel(confirmed, false)).toBe('Остановки');
    const store = prepareEvent({
        ...concert,
        groupTransfer: {
            ...confirmed,
            myRequest: request,
        },
    });

    renderWithStore(<TransferRequest />, store);
    expect(screen.getByText('Перевозчик подтвердил трансфер')).toBeVisible();
    expect(textOnPage()).toContain('1 200 ₽ с человека туда и обратно');
    expect(screen.getByText('Выезд')).toBeVisible();
    await click('Моя заявка');
    expect(screen.getByRole('status')).toHaveTextContent('Моя заявка');
    expect(screen.getByRole('status')).toHaveTextContent(request.city);
});

test('Сохранённая заявка на матч видна до раскрытия, в приглашение попадает только маршрут', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    const store = prepareEvent({
        ...concert,
        event: {
            ...concert.event,
            category: 'sports',
            sport: 'Хоккей',
        },
        groupTransfer: {
            ...transfer,
            myRequest: {
                ...request,
                people: 3,
            },
        },
    });

    renderWithStore(<TransferRequest />, store);
    expect(textOnPage()).toContain('Заявка отправлена · Нижний Тагил · 3 человека');
    expect(textOnPage()).toContain('прямо от арены');
    await click('Пригласить друзей');
    expect(screen.getByRole('status')).toHaveTextContent('Ссылка на трансфер скопирована');
    const link = new URL(writeText.mock.calls[0][0]);
    expect(Object.fromEntries(link.searchParams)).toEqual({
        transfer: '1',
        origin: request.city,
        people: '1',
    });
});

test('Недоступная точка посадки требует ручного выбора и не подставляет чужое расписание', async () => {
    const store = prepareEvent();
    store.dispatch(setTransferCity('Москва'));
    renderWithStore(<EventPlanner />, store);
    expect(textOnPage()).toContain('Место посадки уточняется');
    await click(/Выбрать трансфер/);
    await click('Присоединиться');
    expect(screen.getByLabelText('Место посадки')).toHaveValue('');
    expect(screen.getByLabelText('Место посадки')).toBeInvalid();
});

test('Ограничение по дате сохраняет объяснение и блокирует подачу заявки', () => {
    const store = prepareEvent();
    store.dispatch(
        dashboardSlice.actions.setTripFields({
            ...DASHBOARD_INITIAL_STATE,
            returnBy: '26 декабря',
        }),
    );
    renderWithStore(<TransferRequest />, store);
    expect(screen.getByText(/Трансфер вернётся позже/)).toBeVisible();
    expect(button('Присоединиться')).toBeDisabled();
});

test('Пока статус заявки не проверен, фокус остаётся на карточке без повторной отправки', () => {
    const store = prepareEvent();
    store.dispatch(setPanel('request'));
    store.dispatch(setCheckingTransfer(true));
    renderWithStore(<TransferRequest />, store);
    expect(screen.getByText('Проверяем статус заявки…')).toBeVisible();
    expect(screen.getByRole('region')).toHaveFocus();
    expect(screen.queryByRole('form')).toBeNull();
});

test('Бюджет сравнивается с трансфером и входом без расходов на отель', () => {
    const store = prepareEvent();
    store.dispatch(dashboardSlice.actions.setTripFields({
        ...DASHBOARD_INITIAL_STATE,
        budget: '3000',
    }));
    store.dispatch(setSelection('transfer'));
    renderWithStore(<EventPlanner />, store);
    expect(textOnPage()).toContain('В пределах бюджета. Остаётся 300 ₽');
});

test('Без тарифа не подставляет ноль и не сравнивает с бюджетом', () => {
    const store = prepareEvent({
        ...concert,
        groupTransfer: {
            ...transfer,
            estimatedPrice: Number.NaN,
        },
    });

    store.dispatch(dashboardSlice.actions.setTripFields({
        ...DASHBOARD_INITIAL_STATE,
        budget: '3000',
    }));
    store.dispatch(setSelection('transfer'));
    renderWithStore(<EventPlanner />, store);
    expect(screen.getAllByText('Цена уточняется')).toHaveLength(4);
    expect(textOnPage()).not.toContain('В пределах бюджета');
    expect(button('К заявке')).toBeEnabled();
});

test('После срока решения таймер меняет пояснение без отмены трансфера', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-25T17:59:45+05:00'));
    const store = prepareEvent();
    const { unmount } = renderWithStore(<TransferConditions />, store);
    expect(textOnPage()).toContain('Осталось 3 пассажира');
    act(() => {
        vi.advanceTimersByTime(30000);
    });
    expect(screen.getByText('Решение ещё не получено')).toBeVisible();
    expect(store.getState().event.data?.groupTransfer?.status).toBe('collecting');
    unmount();
    expect(vi.getTimerCount()).toBe(0);
});
