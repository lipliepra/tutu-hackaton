import {
    concert,
    flight,
    request,
    transfer,
    trip,
} from '../../../common/tests/fixtures';
import {
    formatDuration,
    formatNightCount,
} from '../../../common/utils/formatTravel';
import { getTripContents } from '../../../common/utils/getTripContents';
import { getTripParams } from '../../../modules/dashboard/getTripParams';
import { DASHBOARD_INITIAL_STATE } from '../../../modules/dashboard/redux/store/initial';
import { EVENT_DEFAULT_STATE } from '../redux/store/initial';
import { getMissingSelection } from '../utils/getMissingSelection';
import { getPreferredOptions } from '../utils/getPreferredOptions';
import { getSummaryTitle } from '../utils/getSummaryTitle';
import { getTransferProgress } from '../utils/getTransferProgress';
import { getTransferRestriction } from '../utils/getTransferRestriction';
import { getTransferTimingLabel } from '../utils/getTransferTimingLabel';
import { getTransferToggleLabel } from '../utils/getTransferToggleLabel';
import { getTripDocuments } from '../utils/getTripDocuments';
import { type IEventRootState } from '../types';

const params = getTripParams(DASHBOARD_INITIAL_STATE);

test('При равной стоимости приоритет у раннего возвращения, ручной выбор не меняется', () => {
    const options = {
        ...trip.route.options,
        nights: 0,
    };

    const early = {
        nights: 0,
        options,
        issue: null,
        totalPrice: 4970,
        homeAt: '2026-12-27T00:58',
    };

    const data = {
        ...concert,
        choices: {
            ...concert.choices,
            formats: [
                ...concert.choices.formats,
                early,
            ],
        },
    };

    expect(getPreferredOptions(data, params)).toEqual(options);
    expect(getPreferredOptions(data, {
        ...params,
        nights: 1,
    })).toBeUndefined();
    expect(getPreferredOptions(data, {
        ...params,
        service: 'transfer',
    })).toBeUndefined();
    expect(getPreferredOptions(data)).toBeUndefined();
});

test.each([
    [
        '2026-12-27T14:00',
        'на следующий день',
    ],
    [
        '2026-12-28T12:00',
        'через два дня',
    ],
    [
        '2026-12-29T01:00',
        'с ночёвкой',
    ],
])('Заголовок для прибытия %s', (homeAt, title) => {
    expect(getSummaryTitle({
        ...trip.route,
        homeAt,
    }, trip.date)).toContain(title);
});

test('Выбранная остановка исчезла, закрылась или нарушает ограничение по дате', () => {
    const state: IEventRootState = {
        ...EVENT_DEFAULT_STATE,
        params,
        selection: 'transfer',
    };

    const missing = {
        ...state,
        transferCity: 'Москва',
    };

    expect(getMissingSelection(state, {
        ...concert,
        groupTransfer: null,
    })).toBe(true);
    expect(
        getMissingSelection(state, {
            ...concert,
            groupTransfer: {
                ...transfer,
                status: 'declined',
            },
        }),
    ).toBe(true);
    expect(getMissingSelection(missing, concert)).toBe(true);
    expect(getMissingSelection({
        ...state,
        params: {
            ...params,
            origin: 'Москва',
        },
    }, concert)).toBe(false);
    expect(getMissingSelection({
        ...state,
        params: {
            ...params,
            returnBy: trip.date,
        },
    }, concert)).toBe(true);
    expect(
        getMissingSelection(state, {
            ...concert,
            groupTransfer: {
                ...transfer,
                myRequest: request,
            },
        }),
    ).toBe(false);
    expect(getMissingSelection({
        ...state,
        params: undefined,
    }, concert)).toBe(true);
});

test('Ограничения учитывают день прибытия после полуночи, границы включительны', () => {
    const stop = transfer.stops[0];
    expect(getTransferRestriction(stop, {
        ...params,
        returnBy: trip.date,
    })).toMatch(/позже/);
    expect(getTransferRestriction(stop, {
        ...params,
        departureFrom: trip.returnDate,
    })).toMatch(/раньше/);
    expect(getTransferRestriction(stop, {
        departureFrom: trip.date,
        returnBy: trip.returnDate,
    })).toBeNull();
});

test.each([
    [
        39,
        '6 пассажиров',
    ],
    [
        43,
        '2 пассажира',
    ],
    [
        44,
        '1 пассажир',
    ],
    [
        45,
        'Ждём решения',
    ],
    [
        46,
        'Ждём решения',
    ],
] as const)('Сбор при %i пассажирах', (total, expected) => {
    expect(getTransferProgress(transfer, total, 0)).toContain(expected);
});

test('Срок по Екатеринбургу и явный часовой пояс задают одно время решения', () => {
    const now = Date.parse('2026-12-25T13:00Z');
    expect(getTransferProgress(transfer, 44, now)).toBe('Решение ещё не получено');
    expect(getTransferProgress({
        ...transfer,
        decisionBy: '2026-12-25T13:00:00Z',
    }, 45, now)).toBe(
        'Решение ещё не получено',
    );
    expect(getTransferTimingLabel({
        ...transfer.timing,
        delay: 5,
    })).toContain('задержка 5 мин');
    expect(getTransferToggleLabel({
        ...transfer,
        status: 'confirmed',
    }, false)).toBe('Остановки');
});

test('Документы учитывают оба автобуса в аэропорт, перелёт, трансферы и проживание', () => {
    const tickets = getTripDocuments({
        ...flight.event,
        ...flight.plan,
    });

    expect(tickets.map((item) => item.kind)).toEqual([
        'event',
        'bus',
        'flight',
        'transfer',
        'transfer',
        'flight',
        'bus',
    ]);
    expect(tickets.reduce((total, ticket) => total + (ticket.cost ?? 0), 0)).toBe(flight.plan.totalPrice);
    const route = {
        ...flight.plan.route,
        stay: trip.route.stay,
        options: {
            ...trip.route.options,
            nights: 2,
        },
    };

    const documents = getTripDocuments({
        ...flight.event,
        ...flight.plan,
        route,
        hasTicket: true,
    });

    expect(documents.find((d) => d.title === 'Трансфер в аэропорт')?.start.detail).toContain(
        trip.route.stay.name,
    );
    expect(documents.some((d) => d.kind === 'event')).toBe(false);
    expect(formatNightCount(2)).toBe('2 ночи');
    expect(formatDuration(48)).toBe('48 мин');
});

test('Ночное событие в своём городе заканчивается на следующий день', () => {
    const local = {
        ...trip,
        route: null,
        endTime: '01:00',
    };

    expect(getTripDocuments(local)).toMatchObject([{ end: { time: '2026-12-27T01:00' } }]);
    expect(getTripContents({
        ...local,
        hasTicket: true,
    })).toBe('Билет уже есть');
});
