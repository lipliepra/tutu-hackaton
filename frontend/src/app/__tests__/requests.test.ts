import { RuntimeStatuses } from '../../common/enums/statuses';
import {
    booking,
    concert,
    source,
    trip,
} from '../../common/tests/fixtures';
import {
    createTestStore,
    mockApi,
    response,
    settle,
} from '../../common/tests/store';
import { DASHBOARD_INITIAL_STATE } from '../../modules/dashboard/redux/store/initial';
import { eventPageActions } from '../../pages/event/redux/actions';
import {
    eventsPageActions,
    searchResultsActions,
} from '../../pages/events/redux/actions';
import { startSearch } from '../../pages/events/redux/reducers';
import { mainPageActions } from '../../pages/main/redux/actions';
import { tripsPageActions } from '../../pages/trips/redux/actions';

test.each([
    [
        'main',
        mainPageActions.getMainEvents,
        mainPageActions.resetMainPage,
        { featuredEvents: [trip] },
    ],
    [
        'events',
        eventsPageActions.getEvents,
        eventsPageActions.resetEventsPage,
        { list: [trip] },
    ],
    [
        'trips',
        tripsPageActions.getTrips,
        tripsPageActions.resetTripsPage,
        {
            list: [booking],
            transferRequests: [],
        },
    ],
    [
        'event',
        () => eventPageActions.initEvent(source),
        eventPageActions.resetEventPage,
        concert,
    ],
] as const)(
    'Поздний ответ и ошибка не меняют состояние %s после ухода со страницы',
    async (key, load, reset, result) => {
        const { get } = mockApi();
        const store = createTestStore();
        get.mockResolvedValueOnce(response(result)).mockRejectedValueOnce(new Error('late'));
        store.dispatch(load());
        store.dispatch(load());
        expect(get.mock.calls[0][1]?.signal?.aborted).toBe(true);
        store.dispatch(reset());
        await settle();
        expect(store.getState()[key].status).toBe(RuntimeStatuses.BeforeInitial);
        expect(get).toHaveBeenCalledTimes(2);
    },
);

test('Остановка проверки альтернатив не меняет подсказку нового поиска', async () => {
    const store = createTestStore();
    const { get } = mockApi();
    store.dispatch(searchResultsActions.applySuggestion());
    store.dispatch(searchResultsActions.checkAlternatives());
    await settle();
    expect(store.getState().events.suggestion).toBe('edit');
    expect(get).not.toHaveBeenCalled();
    store.dispatch(startSearch({
        ...DASHBOARD_INITIAL_STATE,
        budget: '100',
    }));
    get.mockResolvedValueOnce(response({ list: [] }));
    store.dispatch(searchResultsActions.checkAlternatives());
    store.dispatch(eventsPageActions.resetEventsPage());
    await settle();
    expect(store.getState().events.suggestion).toBeUndefined();
    expect(get).toHaveBeenCalledOnce();
});

test('Пустой ответ главной обрабатывается при повторной загрузке', async () => {
    const store = createTestStore();
    const { get } = mockApi();
    store.dispatch(mainPageActions.getMainEvents());
    await settle();
    expect(get).toHaveBeenCalledWith('/main', expect.anything());
    expect(store.getState().main).toMatchObject({
        status: RuntimeStatuses.Ready,
        featuredEvents: [],
    });
});
