import {
    fireEvent,
    screen,
} from '@testing-library/react';

import { RuntimeStatuses } from '../../../common/enums/statuses';
import {
    concert,
    flight,
    transfer,
    trip,
} from '../../../common/tests/fixtures';
import {
    button,
    click,
    mockApi,
    prepareEvent,
    renderWithStore,
    response,
    textOnPage,
} from '../../../common/tests/store';
import { type ITripOptions } from '../../../common/types/itinerary';
import { DASHBOARD_INITIAL_STATE } from '../../../modules/dashboard/redux/store/initial';
import {
    setEvents,
    startSearch,
} from '../../events/redux/reducers';
import { tripSelectionSelector } from '../../events/redux/store/selectors';
import { EventPlanner } from '../components/EventPlanner';
import {
    setBookingStatus,
    setPanel,
} from '../redux/reducers';
import {
    planFormTripSelector,
    selectedTripOptionsSelector,
    transferPriceSelector,
} from '../redux/store/selectors';
import { type IEventResult } from '../types';

test.each([
    true,
    false,
])('Событие в своём городе, билеты уже есть у всех — %s', (hasTicket) => {
    const plan = {
        ...concert.plan,
        origin: trip.city,
        people: 2,
        route: null,
        transportPrice: 0,
        accommodationPrice: 0,
        returnDate: trip.date,
        hasTicket,
        totalPrice: hasTicket
            ? 0
            : 3000,
    };

    const store = prepareEvent({
        ...concert,
        plan,
        choices: null,
        groupTransfer: null,
    });

    renderWithStore(<EventPlanner />, store);
    expect(screen.getAllByText('Событие в вашем городе')[0]).toBeVisible();
    if (hasTicket) {
        expect(screen.getByText('Билет уже есть. Оформлять поездку не нужно.')).toBeVisible();
        expect(screen.queryByRole('button', { name: 'К оформлению' })).not.toBeInTheDocument();
    } else {
        expect(textOnPage()).toContain('3 000 ₽ за 2 чел.');
        expect(screen.getByText('В расчёт входят только билеты на событие.')).toBeVisible();
        expect(screen.getAllByRole('button', { name: 'К оформлению' })[0]).toBeEnabled();
    }
});

test('Для перелёта с неизвестным временем окончания показывает только время начала', async () => {
    const store = prepareEvent({
        ...flight,
        event: {
            ...flight.event,
            endTime: '',
        },
        plan: {
            ...flight.plan,
            route: {
                ...flight.plan.route,
                timing: undefined,
            },
        },
    });

    renderWithStore(<EventPlanner />, store);
    expect(screen.getByText(flight.event.time)).toBeVisible();
    expect(textOnPage()).toContain('Выход с площадки · 10 мин');
    vi.stubGlobal('navigator', { clipboard: { writeText: vi.fn().mockRejectedValue(new Error('blocked')) } });
    await click('Поделиться поездкой');
    expect(screen.getByLabelText<HTMLInputElement>('Скопируйте ссылку на поездку').value).toContain(
        flight.event.id,
    );
});

test('Задержка, единственный рейс и недоступный отель отражаются в деталях поездки', async () => {
    const timing = {
        ...trip.route.timing,
        delay: 50,
        available: -10,
        margin: -60,
        endAt: '2026-12-26T22:50',
        earliest: '2026-12-26T23:40',
    };

    const route = {
        ...trip.route,
        eveningMargin: timing.margin,
        timing,
    };

    const hotels = concert.choices.hotels.map((hotel, index) =>
        index
            ? {
                ...hotel,
                issue: {
                    code: 'BUDGET',
                    message: 'Вне бюджета',
                },
            }
            : hotel,
    );

    const choices = {
        ...concert.choices,
        departures: [],
        returns: ['08:00'],
        hotels,
    };

    const store = prepareEvent({
        ...concert,
        plan: {
            ...concert.plan,
            people: 2,
            route,
            totalPrice: 9940,
        },
        choices,
    });

    renderWithStore(<EventPlanner />, store);
    expect(textOnPage()).toContain('9 940 ₽ за 2 чел. · 4 970 ₽ на человека');
    expect(screen.queryByLabelText('Рейс туда')).toBeNull();
    expect(screen.queryByLabelText('Рейс обратно')).toBeNull();
    expect(screen.getByRole('option', { name: /вне бюджета/ })).toBeDisabled();
    await click(screen.getByText('Почему я не успеваю?'));
    expect(textOnPage()).toContain('Окончание с задержкой 50 мин');
    expect(textOnPage()).toContain('Рейс уходит за 10 мин до окончания события.');
});

test('Во время бронирования повторная отправка пропускает даже валидацию', () => {
    const store = prepareEvent();
    const { post } = mockApi();
    store.dispatch(setPanel('contacts'));
    store.dispatch(setBookingStatus(RuntimeStatuses.Loading));
    renderWithStore(<EventPlanner />, store);
    fireEvent.submit(screen.getByRole('form', { name: 'Контактные данные' }));
    expect(post).not.toHaveBeenCalled();
    expect(store.getState().event.validateContacts).toBeFalsy();
});

test('Подтверждённый трансфер из выдачи требует явного выбора до оформления', async () => {
    const options: ITripOptions = {
        departure: '15:15',
        nights: 0,
        hotel: 0,
        service: 'transfer',
    };

    const route = {
        ...trip.route,
        mode: 'Трансфер',
        options,
        stay: null,
        timing: transfer.timing,
        eveningMargin: transfer.timing.margin,
        atVenue: transfer.atVenue,
        homeAt: transfer.stops[0].homeAt,
        inbound: {
            departure: transfer.fromVenue,
            arrival: transfer.stops[0].homeAt,
            price: 600,
        },
        outbound: {
            departure: transfer.stops[0].pickupAt,
            arrival: transfer.atVenue,
            price: 600,
        },
    };

    const plan = {
        ...concert.plan,
        route,
        totalPrice: 2700,
        accommodationPrice: 0,
        transportPrice: 1200,
    };

    const data: IEventResult = {
        ...concert,
        plan,
        groupTransfer: {
            ...transfer,
            price: 1200,
            status: 'confirmed',
        },
        choices: {
            ...concert.choices,
            formats: [{
                nights: 0,
                options,
                issue: null,
                totalPrice: 2700,
                homeAt: route.homeAt,
            }],
        },
    };

    const store = prepareEvent(data);
    store.dispatch(startSearch(DASHBOARD_INITIAL_STATE));
    store.dispatch(setEvents([{
        ...concert.event,
        ...plan,
    }]));
    const state = store.getState();
    expect(tripSelectionSelector(state, trip.id)?.options).toEqual({
        service: 'transfer',
        departure: '15:15',
    });
    expect(selectedTripOptionsSelector(state)).toBeUndefined();
    expect(planFormTripSelector(state)?.stops).toEqual(transfer.stops.map((stop) => stop.city));
    expect(transferPriceSelector(state)).toBe(2700);
    const { get } = mockApi();
    get.mockResolvedValue(response(data));
    renderWithStore(<EventPlanner />, store);
    expect(textOnPage()).toContain('Прямо к площадке');
    expect(textOnPage()).toContain('От площадки · 10 мин запаса');
    expect(screen.getByText(/Чтобы перейти к оформлению/)).toBeVisible();
    expect(screen.queryByRole('button', { name: 'К оформлению' })).toBeNull();
    await click(/Выбрать рейс/);
    expect(button(/Рейс выбран/)).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByRole('button', { name: 'К оформлению' })[0]).toBeEnabled();
    await click(/Рейс выбран/);
    expect(get).toHaveBeenCalledTimes(1);
});

test('Неполный вариант без параметров рейса не отправляет запрос и не сбрасывает маршрут', async () => {
    const { get } = mockApi();
    const store = prepareEvent();
    const incomplete = {
        ...concert.choices.formats[2],
        options: undefined,
    };

    get.mockResolvedValue(
        response({
            ...concert,
            choices: {
                ...concert.choices,
                formats: [
                    concert.choices.formats[1],
                    incomplete,
                ],
            },
        }),
    );
    renderWithStore(<EventPlanner />, store);
    await click(screen.getByRole('switch'));
    await click(/Две ночи/);
    expect(get).toHaveBeenCalledTimes(1);
    expect(button(/С ночёвкой/)).toHaveAttribute('aria-pressed', 'true');
});
