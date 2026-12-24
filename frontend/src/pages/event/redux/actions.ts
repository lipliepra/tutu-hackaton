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
    resetEvent,
    setBookingStatus,
    setContactField,
    setEvent,
    setEventError,
    setEventSource,
    setEventStatus,
    setPlanParams,
    setTransfer,
    setTransferCity,
    setTransferPeople,
    setTransferStatus,
} from './reducers';
import {
    bookingIdSelector,
    eventDataSelector,
    eventSourceSelector,
    groupTransferSelector,
    isBookingAllowedSelector,
    isEventBusySelector,
    isExplicitSelector,
    isSavingSelector,
    planParamsSelector,
    transferPeopleSelector,
    transferStopSelector,
    tripFieldsSelector,
    tripSelector,
} from './store/selectors';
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

    const params = bookingId !== null
        ? { bookingId }
        : planParamsSelector(state);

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
        origin: source.suggestedOrigin && dashboard.origin === DASHBOARD_INITIAL_STATE.origin
            ? source.suggestedOrigin
            : dashboard.origin,
    };

    dispatch(setEventSource(source));
    dispatch(setTripFields(fields));

    if (source.bookingId === null && (source.fields || source.auto)) {
        dispatch(setPlanParams({
            ...getTripParams(fields), ...source.options,
        }));
    }

    dispatch(getEvent());
};

const planTrip = (): ThunkActionBase => (dispatch, getState) => {
    dispatch(setPlanParams(getTripParams(tripFieldsSelector(getState()))));
    dispatch(getEvent());
};

const editTrip = (): ThunkActionBase => (dispatch) => {
    dispatch(setPlanParams(undefined));
    dispatch(getEvent());
};

const setTripOptions = (options: ITripOptions): ThunkActionBase => (dispatch, getState) => {
    dispatch(setPlanParams({
        ...getTripParams(tripFieldsSelector(getState())), ...options,
    }));
    dispatch(getEvent());
};

const changeTicket = (hasTicket: boolean): ThunkActionBase => (dispatch, getState) => {
    const state = getState();
    const fields = {
        ...tripFieldsSelector(state), hasTicket,
    };

    const options = isExplicitSelector(state)
        ? tripSelector(state)?.route?.options
        : eventSourceSelector(state)?.options;

    dispatch(setTripFields(fields));
    dispatch(setPlanParams({
        ...getTripParams(fields), ...options,
    }));
    dispatch(getEvent());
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
            : Number(budget),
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

const changeTransfer = (request: ITransferRequest | null): ThunkActionBase => (dispatch, getState) => {
    const state = getState();
    const data = eventDataSelector(state);

    if (!data || isEventBusySelector(state) || bookingIdSelector(state) !== null) return;

    const url = ENDPOINTS.transfer(data.event.id);
    const {
        signal,
        runFinally,
    } = bookingRequests.start(getState);

    dispatch(setTransferStatus(RuntimeStatuses.Loading));

    const update = request
        ? API_CONTROLLER.put<IGroupTransfer>(url, request, { signal })
        : API_CONTROLLER.delete<IGroupTransfer>(url, { signal });

    update
        .then((response) => {
            if (signal.aborted) return;

            const result = response.data.result;

            if (result) {
                dispatch(setTransfer(result));
                dispatch(setTransferStatus(RuntimeStatuses.Ready));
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

const requestTransfer = (): ThunkActionBase => (dispatch, getState) => {
    const state = getState();
    const transfer = groupTransferSelector(state);
    const stop = transferStopSelector(state);
    const people = Number(transferPeopleSelector(state));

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
};

export const bookingActions = {
    bookTrip,
    setContactField,
};

export const transferActions = {
    requestTransfer,
    cancelTransfer,
    setTransferCity,
    setTransferPeople,
};
