import {
    request,
    trip,
} from '../../../common/tests/fixtures';
import { DASHBOARD_INITIAL_STATE } from '../../../modules/dashboard/redux/store/initial';
import { createTripLink } from '../utils/createTripLink';
import { getEventSource } from '../utils/getEventSource';
import { readTripLink } from '../utils/readTripLink';

const fields = {
    ...DASHBOARD_INITIAL_STATE,
    people: '2',
    budget: '7000',
    departureFrom: '26 декабря',
    returnBy: '27 декабря',
    hasTicket: true,
};

const params = {
    id: trip.id,
    fields,
    options: trip.route.options,
};

test('Общая ссылка сохраняет условия поездки, даты и выбранные рейсы', () => {
    const url = new URL(createTripLink(params));
    const result = getEventSource({
        id: trip.id,
        search: url.search,
        state: null,
    });

    expect(result.fields).toEqual(fields);
    expect(result.options).toEqual(params.options);
    expect(result.bookingId).toBeNull();
    expect(result.openRequest).toBe(false);
});

test('В приглашении нет персональной заявки, переход из списка заявок восстанавливает город', () => {
    const url = new URL(createTripLink({
        id: trip.id,
        fields: DASHBOARD_INITIAL_STATE,
        invite: true,
    }));

    expect(readTripLink(url.searchParams)).toMatchObject({
        fields: DASHBOARD_INITIAL_STATE,
        openRequest: true,
        options: undefined,
    });
    const fromTrips = getEventSource({
        id: trip.id,
        search: '',
        state: { transferRequest: {
            ...request,
            people: 100,
        } },
    });

    expect(fromTrips.fields?.people).toBe('1');
    expect(fromTrips.fields?.origin).toBe(request.city);
});

test('Ссылка на подтверждённый трансфер восстанавливает вид транспорта', () => {
    const options = {
        ...params.options,
        service: 'transfer' as const,
        nights: 0,
        returnDeparture: undefined,
    };

    const url = new URL(createTripLink({
        ...params,
        options,
    }));

    expect(readTripLink(url.searchParams)?.options).toEqual(options);
});

test.each([
    'origin=',
    'people=0',
    'budget=0',
    'budget=-1',
    'budget=9999999999999999999',
    'departureFrom=bad',
    'returnBy=bad',
    'returnBy=2026-12-25',
])('Некорректное поле %s отклоняет весь набор условий', (field) => {
    const query = new URL(createTripLink(params)).searchParams;
    const [key, value] = field.split('=');
    query.set(key, value);
    expect(readTripLink(query)).toBeUndefined();
});

test.each([
    '',
    'departure=bad',
    'departure=15:45',
    'departure=15:45&nights=5',
    'departure=15:45&nights=1',
    'departure=15:45&nights=1&hotel=-1',
])('Неполный вариант %s не сбрасывает город', (suffix) => {
    const query = new URLSearchParams('origin=Москва&people=2&' + suffix);
    expect(readTripLink(query)).toMatchObject({
        fields: { origin: 'Москва' },
        options: undefined,
    });
});

test('Некорректный обратный рейс не отменяет корректный выезд', () => {
    const query = new URL(createTripLink(params)).searchParams;
    query.set('returnDeparture', 'bad');
    expect(readTripLink(query)?.options).toEqual({
        departure: '15:45',
        hotel: 0,
        nights: 1,
    });
});
