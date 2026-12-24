import { RuntimeStatuses } from '../../../common/enums/statuses';
import {
    concert,
    request,
    source,
    transfer,
    trip,
} from '../../../common/tests/fixtures';
import {
    createTestStore,
    mockApi,
    prepareEvent,
    response,
    settle,
} from '../../../common/tests/store';
import { getTripParams } from '../../../modules/dashboard/getTripParams';
import {
    DASHBOARD_INITIAL_STATE,
    dashboardSlice,
} from '../../../modules/dashboard/redux/dashboardSlice';
import {
    bookingActions,
    eventPageActions,
    plannerActions,
    transferActions,
} from '../redux/actions';
import {
    setCheckingTransfer,
    setEvent,
    setEventSource,
    setPanel,
    setPlanParams,
    setSelection,
    setTransfer,
    setTransferPeople,
} from '../redux/reducers';
import { EVENT_DEFAULT_STATE } from '../redux/store/initial';
import {
    documentsSelector,
    transferPriceSelector,
} from '../redux/store/selectors';

test('Пустая карточка не создаёт заказ и не меняет заявки', () => {
    const store = createTestStore();
    const {
        get,
        post,
        remove,
    } = mockApi();

    store.dispatch(eventPageActions.getEvent());
    store.dispatch(bookingActions.openContacts());
    store.dispatch(bookingActions.bookTrip());
    store.dispatch(transferActions.cancelTransfer());
    store.dispatch(transferActions.verifyTransfer());
    store.dispatch(setTransfer(transfer));
    expect(store.getState().event).toEqual(EVENT_DEFAULT_STATE);
    expect(documentsSelector(store.getState())).toEqual([]);
    expect(get).not.toHaveBeenCalled();
    expect(post).not.toHaveBeenCalled();
    expect(remove).not.toHaveBeenCalled();
});

test('Предложенный город при входе и отсутствие результата загрузки', async () => {
    const store = createTestStore();
    mockApi();
    store.dispatch(eventPageActions.initEvent({
        ...source,
        suggestedOrigin: 'Екатеринбург',
    }));
    await settle();
    expect(store.getState().dashboard.trip?.origin).toBe('Екатеринбург');
    expect(store.getState().event.status).toBe(RuntimeStatuses.Error);
});

test('Автоматический расчёт уточняет самый дешёвый доступный вариант только один раз', async () => {
    const store = prepareEvent();
    const { get } = mockApi();
    const alternative = {
        ...concert,
        plan: {
            ...concert.plan,
            totalPrice: 7170,
        },
    };

    get.mockResolvedValueOnce(response(alternative)).mockResolvedValue(response(concert));
    store.dispatch(eventPageActions.getEvent());
    await settle();
    expect(get).toHaveBeenCalledTimes(2);
    expect(get.mock.lastCall?.[1]?.params).toMatchObject(trip.route.options);
    expect(store.getState().event.data?.plan?.totalPrice).toBe(4970);
});

test('Некорректный бюджет блокирует расчёт, повторное планирование сохраняет выбранный трансфер', async () => {
    const store = prepareEvent();
    const { get } = mockApi();
    get.mockResolvedValue(response(concert));
    const setBudget = (budget: string) =>
        store.dispatch(dashboardSlice.actions.setTripFields({
            ...DASHBOARD_INITIAL_STATE,
            budget,
        }));

    setBudget('-1');
    store.dispatch(plannerActions.planTrip());
    expect(get).not.toHaveBeenCalled();
    setBudget('5000');
    store.dispatch(setSelection('transfer'));
    store.dispatch(plannerActions.planTrip());
    await settle();
    expect(get).toHaveBeenCalledOnce();
    expect(store.getState().event.selection).toBe('transfer');
});

test('При смене параметров и обновлении цены требуется новое согласие', () => {
    const store = prepareEvent();
    store.dispatch(bookingActions.openContacts());
    expect(store.getState().event.acceptedPrice).toBe(4970);
    store.dispatch(setEvent({
        ...concert,
        plan: {
            ...concert.plan,
            totalPrice: 6000,
        },
    }));
    expect(store.getState().event.panel).toBeNull();
    expect(store.getState().event.acceptedPrice).toBeUndefined();
    store.dispatch(setPanel('contacts'));
    store.dispatch(setPlanParams(getTripParams(DASHBOARD_INITIAL_STATE)));
    expect(store.getState().event.panel).toBeNull();
});

test('Заказ без маршрута отправляет только стоимость входа, без номера заказа успеха нет', async () => {
    const store = prepareEvent({
        ...concert,
        plan: {
            ...concert.plan,
            route: null,
            totalPrice: 1500,
        },
    });

    const { post } = mockApi();
    store.dispatch(dashboardSlice.actions.setTripFields({
        ...DASHBOARD_INITIAL_STATE,
        budget: '500',
    }));
    store.dispatch(bookingActions.openContacts());
    store.dispatch(bookingActions.bookTrip());
    await settle();
    expect(post.mock.calls[0][1]).toMatchObject({
        budget: 1500,
        options: null,
    });
    expect(store.getState().event.bookingStatus).toBe(RuntimeStatuses.Error);
});

test('Закрытие карточки блокирует переход из завершившегося позже бронирования', async () => {
    const store = prepareEvent();
    const { post } = mockApi();
    post.mockResolvedValue(response({ bookingId: 'late' }));
    store.dispatch(bookingActions.openContacts());
    store.dispatch(bookingActions.bookTrip());
    store.dispatch(eventPageActions.resetEventPage());
    await settle();
    expect(post.mock.calls[0][2]?.signal?.aborted).toBe(true);
    expect(store.getState().event).toEqual(EVENT_DEFAULT_STATE);
});

test('Нельзя добавить пассажиров в оформленную поездку или во время сверки', () => {
    const store = prepareEvent();
    const { put } = mockApi();
    store.dispatch(setEventSource({
        ...source,
        bookingId: 'ok',
    }));
    store.dispatch(transferActions.requestTransfer());
    store.dispatch(setEventSource(source));
    store.dispatch(setTransferPeople('0'));
    store.dispatch(transferActions.requestTransfer());
    expect(transferPriceSelector(store.getState())).toBeNull();
    store.dispatch(setTransfer({
        ...transfer,
        myRequest: request,
    }));
    store.dispatch(transferActions.requestTransfer());
    store.dispatch(setCheckingTransfer(true));
    store.dispatch(transferActions.requestTransfer());
    expect(put).not.toHaveBeenCalled();
});

test('Пустой ответ PUT требует сверки, повторная проверка не создаёт вторую заявку', async () => {
    const store = prepareEvent();
    const {
        get,
        put,
    } = mockApi();

    store.dispatch(transferActions.requestTransfer());
    await settle();
    expect(store.getState().event.checkingTransfer).toBe(true);
    expect(store.getState().event.transferStatus).toBe(RuntimeStatuses.Error);
    get.mockResolvedValueOnce(response(concert));
    store.dispatch(transferActions.verifyTransfer());
    await settle();
    expect(store.getState().event.checkingTransfer).toBe(false);
    expect(store.getState().event.transferStatus).toBe(RuntimeStatuses.Error);
    expect(put).toHaveBeenCalledOnce();
    expect(get).toHaveBeenCalledTimes(2);
});

test.each([
    'success',
    'error',
    'verify',
])(
    'Отменённый запрос трансфера %s не меняет новую карточку',
    async (mode) => {
        const store = prepareEvent();
        const {
            get,
            put,
        } = mockApi();

        if (mode === 'error') put.mockRejectedValueOnce(new Error('timeout'));
        if (mode === 'verify') {
            get.mockResolvedValueOnce(response(concert));
            store.dispatch(setCheckingTransfer(true));
            store.dispatch(transferActions.verifyTransfer());
        } else {
            store.dispatch(transferActions.requestTransfer());
        }
        store.dispatch(eventPageActions.resetEventPage());
        await settle();
        expect(store.getState().event).toEqual(EVENT_DEFAULT_STATE);
        expect(get.mock.calls.length + put.mock.calls.length).toBe(1);
    },
);
