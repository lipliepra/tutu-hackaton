import { API_CONTROLLER } from '../../../api/controller';
import { ROUTING_URLS } from '../../../common/constants/urls';
import { RuntimeStatuses } from '../../../common/enums/statuses';
import { type ITripOptions } from '../../../common/types/itinerary';
import {
    type IBooking,
    type IGroupTransfer,
    type ITransferRequest,
} from '../../../common/types/trips';
import { createRequestManager } from '../../../common/utils/createRequestManager';
import { navigation } from '../../../common/utils/navigation';
import { onCatch } from '../../../common/utils/onCatch';
import { getTripParams } from '../../../modules/dashboard/getTripParams';
import {
    DASHBOARD_INITIAL_STATE,
    dashboardSlice,
} from '../../../modules/dashboard/redux/dashboardSlice';
import { ENDPOINTS } from './endpoints';
import {
    acceptPrice,
    resetEvent,
    setBookingStatus,
    setCheckingTransfer,
    setContactField,
    setEvent,
    setEventError,
    setEventSource,
    setEventStatus,
    setPanel,
    setPlanParams,
    setSelection,
    setTransfer,
    setTransferCity,
    setTransferPeople,
    setTransferStatus,
    validateContacts,
} from './reducers';
import {
    bookingIdSelector,
    checkingTransferSelector,
    eventDataSelector,
    eventSourceSelector,
    groupTransferSelector,
    isBookingAllowedSelector,
    isEventBusySelector,
    isRequestSelectedSelector,
    isSavingSelector,
    planParamsSelector,
    selectedTripOptionsSelector,
    transferPeopleSelector,
    transferRestrictionSelector,
    transferStopSelector,
    tripFieldsSelector,
    tripSelector,
} from './store/selectors';
import { getPreferredOptions } from '../utils/getPreferredOptions';
import {
    type IEventResult,
    type IEventSource,
    type IState,
    type ThunkActionBase,
} from '../types';

const eventRequests = createRequestManager<IState>();
const bookingRequests = createRequestManager<IState>();

const { setTripFields } = dashboardSlice.actions;

const getEvent = (): ThunkActionBase => (dispatch, getState) => {
    const state = getState();
    const source = eventSourceSelector(state);

    if (!source || isSavingSelector(state)) return;

    const {
        id,
        bookingId,
    } = source;

    const plan = planParamsSelector(state);
    // В выдаче бюджет фильтрует варианты. В карточке сравниваем его с полным расчётом.
    const params = bookingId !== null
        ? { bookingId }
        : plan && {
            ...plan,
            budget: undefined,
        };

    const {
        signal,
        runFinally,
    } = eventRequests.start(getState);

    dispatch(setEventStatus(RuntimeStatuses.Loading));

    const config = {
        params,
        signal,
    };

    API_CONTROLLER.get<IEventResult>(ENDPOINTS.event(id), config)
        .then((response) => {
            if (signal.aborted) return;

            const result = response.data.result;

            const preferred = result && getPreferredOptions(result, plan);

            if (preferred) {
                runFinally();

                dispatch(setPlanParams({
                    ...getTripParams(tripFieldsSelector(getState())),
                    ...preferred,
                }));

                dispatch(getEvent());

                return;
            }

            if (result) {
                dispatch(setEvent(result));
                dispatch(setEventStatus(RuntimeStatuses.Ready));
            } else {
                dispatch(setEventError({}));
            }

            runFinally();
        })
        .catch(onCatch({
            dispatch,
            runFinally,
            runError: (error) => {
                if (signal.aborted) return false;

                return setEventError({
                    status: error.response?.status,
                    message: error.response?.data?.message ?? undefined,
                });
            },
        }));
};

const initEvent = (source: IEventSource): ThunkActionBase => (dispatch, getState) => {
    const { dashboard } = getState();
    const fields = source.fields ?? {
        ...dashboard,
        hasTicket: source.auto === false && dashboard.hasTicket,
        origin: source.suggestedOrigin && dashboard.origin === DASHBOARD_INITIAL_STATE.origin
            ? source.suggestedOrigin
            : dashboard.origin,
    };

    dispatch(setEventSource(source));
    dispatch(setTripFields(fields));

    if (source.bookingId === null && (source.fields || source.auto)) {
        dispatch(setPlanParams({
            ...getTripParams(fields),
            ...source.options,
        }));
    }

    dispatch(getEvent());
};

const planTrip = (): ThunkActionBase => (dispatch, getState) => {
    const state = getState();
    const fields = tripFieldsSelector(state);
    const trip = tripSelector(state);
    const options = trip?.origin === fields.origin
        ? selectedTripOptionsSelector(state)
        : undefined;

    if (fields.budget && (!Number.isSafeInteger(Number(fields.budget)) || Number(fields.budget) < 1)) return;

    const keepTransfer = isRequestSelectedSelector(state) && trip?.origin === fields.origin;

    dispatch(setSelection(keepTransfer
        ? 'transfer'
        : 'trip'));

    dispatch(setPlanParams({
        ...getTripParams(fields),
        ...options,
    }));

    dispatch(getEvent());
};

const editTrip = (): ThunkActionBase => (dispatch, getState) => {
    eventRequests.abort(getState);

    dispatch(setEventStatus(RuntimeStatuses.Ready));
    dispatch(setPanel(null));
    dispatch(setPlanParams(undefined));
};

const setTripOptions = (options: ITripOptions): ThunkActionBase => (dispatch, getState) => {
    dispatch(setSelection('trip'));

    dispatch(setPlanParams({
        ...getTripParams(tripFieldsSelector(getState())),
        ...options,
    }));

    dispatch(getEvent());
};

const changeTicket = (hasTicket: boolean): ThunkActionBase => (dispatch, getState) => {
    const state = getState();

    const fields = {
        ...tripFieldsSelector(state),
        hasTicket,
    };

    const requested = planParamsSelector(state);

    const options = requested?.nights !== undefined || requested?.service
        ? requested
        : selectedTripOptionsSelector(state);

    dispatch(setTripFields(fields));

    dispatch(setPlanParams({
        ...options,
        ...getTripParams(fields),
    }));

    dispatch(getEvent());
};

const openContacts = (): ThunkActionBase => (dispatch, getState) => {
    const state = getState();
    const trip = tripSelector(state);

    if (!trip || isEventBusySelector(state)) return;

    dispatch(acceptPrice(trip.totalPrice));
    dispatch(setPanel('contacts'));
};

const bookTrip = (): ThunkActionBase => (dispatch, getState) => {
    const state = getState();
    const trip = tripSelector(state);

    if (!trip || !isBookingAllowedSelector(state) || isEventBusySelector(state)) return;

    const { budget } = tripFieldsSelector(state);

    const {
        signal,
        runFinally,
    } = bookingRequests.start(getState);

    dispatch(setBookingStatus(RuntimeStatuses.Loading));

    API_CONTROLLER.post<IBooking>(ENDPOINTS.trips, {
        eventId: trip.id,
        origin: trip.origin,
        people: trip.people,
        hasTicket: trip.hasTicket,
        budget: budget === ''
            ? null
            : Math.max(Number(budget), trip.totalPrice),
        options: trip.route?.options ?? null,
    }, { signal })
        .then((response) => {
            if (signal.aborted) return;

            const bookingId = response.data.result?.bookingId;

            if (bookingId) {
                dispatch(setBookingStatus(RuntimeStatuses.Ready));
                navigation({
                    pathname: `${ROUTING_URLS.URL_EVENTS}/${encodeURIComponent(trip.id)}`,
                    search: `?bookingId=${encodeURIComponent(bookingId)}`,
                }, { replace: true });
            } else {
                dispatch(setBookingStatus(RuntimeStatuses.Error));
            }

            runFinally();
        })
        .catch(onCatch({
            dispatch,
            runFinally,
            runError: () => !signal.aborted && setBookingStatus(RuntimeStatuses.Error),
        }));
};

// После сетевой ошибки проверяем состояние заявки, не повторяя PUT или DELETE.
const verifyTransfer = (): ThunkActionBase => (dispatch, getState) => {
    const state = getState();
    const event = eventDataSelector(state)?.event;

    if (!event || !checkingTransferSelector(state)) return;

    const {
        signal,
        runFinally,
    } = bookingRequests.start(getState);

    dispatch(setTransferStatus(RuntimeStatuses.Loading));

    API_CONTROLLER.get<IEventResult>(ENDPOINTS.event(event.id), {
        signal,
        timeout: 12000,
        params: {
            ...planParamsSelector(state),
            budget: undefined,
        },
    })
        .then(({ data }) => {
            if (signal.aborted) return;

            const transfer = data.result?.groupTransfer;

            if (transfer && transfer.myRequest !== undefined) {
                const changed = Boolean(transfer.myRequest) !== Boolean(groupTransferSelector(state)?.myRequest);

                dispatch(setTransfer(transfer));
                dispatch(setCheckingTransfer(false));
                dispatch(setTransferStatus(changed
                    ? RuntimeStatuses.Ready
                    : RuntimeStatuses.Error));
            } else {
                dispatch(setTransferStatus(RuntimeStatuses.Error));
            }

            runFinally();
        })
        .catch(onCatch({
            dispatch,
            runFinally,
            runError: () => !signal.aborted && setTransferStatus(RuntimeStatuses.Error),
        }));
};

const changeTransfer = (request: ITransferRequest | null): ThunkActionBase => (dispatch, getState) => {
    const state = getState();
    const data = eventDataSelector(state);

    if (!data || checkingTransferSelector(state) || isEventBusySelector(state)) return;

    if (bookingIdSelector(state) !== null) return;

    const url = ENDPOINTS.transfer(data.event.id);
    const {
        signal,
        runFinally,
    } = bookingRequests.start(getState);

    dispatch(setTransferStatus(RuntimeStatuses.Loading));

    const config = {
        signal,
        timeout: 12000,
    };

    const update = request
        ? API_CONTROLLER.put<IGroupTransfer>(url, request, config)
        : API_CONTROLLER.delete<IGroupTransfer>(url, config);

    const reconcile = () => {
        dispatch(setCheckingTransfer(true));
        dispatch(verifyTransfer());
    };

    update
        .then(({ data: response }) => {
            if (signal.aborted) return;

            const result = response.result;

            if (result && (request
                ? result.myRequest
                : result.myRequest === null)) {
                dispatch(setTransfer(result));
                dispatch(setTransferStatus(RuntimeStatuses.Ready));
            } else {
                reconcile();
            }

            runFinally();
        })
        .catch(onCatch({
            dispatch,
            runFinally,
            runError: (error) => {
                if (signal.aborted) return false;

                if (!error.response || error.response.status >= 500 || error.response.status === 408) {
                    reconcile();

                    return false;
                }

                return setTransferStatus(RuntimeStatuses.Error);
            },
        }));
};

const requestTransfer = (): ThunkActionBase => (dispatch, getState) => {
    const state = getState();
    const transfer = groupTransferSelector(state);
    const stop = transferStopSelector(state);
    const people = Number(transferPeopleSelector(state));

    if (transferRestrictionSelector(state) || checkingTransferSelector(state)) return;

    if (!stop || transfer?.status !== 'collecting' || transfer.myRequest) return;

    if (!Number.isSafeInteger(people) || people < 1) return;

    dispatch(changeTransfer({
        city: stop.city,
        people,
    }));
};

const cancelTransfer = (): ThunkActionBase => (dispatch, getState) => {
    if (groupTransferSelector(getState())?.myRequest) dispatch(changeTransfer(null));
};

const resetEventPage = (): ThunkActionBase => (dispatch, getState) => {
    eventRequests.abort(getState);
    bookingRequests.abort(getState);
    dispatch(setTripFields(undefined));
    dispatch(resetEvent());
};

export const eventPageActions = {
    initEvent,
    getEvent,
    resetEventPage,
};

export const plannerActions = {
    planTrip,
    editTrip,
    setTripOptions,
    changeTicket,
    setPanel,
    setSelection,
};

export const bookingActions = {
    openContacts,
    bookTrip,
    validateContacts,
    setContactField,
};

export const transferActions = {
    requestTransfer,
    verifyTransfer,
    cancelTransfer,
    setTransferCity,
    setTransferPeople,
};
