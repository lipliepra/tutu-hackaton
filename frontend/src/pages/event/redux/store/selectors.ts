import { createSelector } from '@reduxjs/toolkit';

import { RuntimeStatuses } from '../../../../common/enums/statuses';
import {
    type IBookingContacts,
    type IState,
} from '../../types';
import { getTripDocuments } from '../../utils/getTripDocuments';

export const eventSourceSelector = (state: IState) => state.event.source;
export const eventDataSelector = (state: IState) => state.event.data;
export const eventSelector = (state: IState) => eventDataSelector(state)?.event;
export const eventErrorSelector = (state: IState) => state.event.error;
export const eventStatusSelector = (state: IState, status: RuntimeStatuses) => state.event.status === status;
export const isEventLoadingSelector = (state: IState) => eventStatusSelector(state, RuntimeStatuses.Loading);
export const bookingStatusSelector = (state: IState, status: RuntimeStatuses) => state.event.bookingStatus === status;
export const contactFieldSelector = (state: IState, field: keyof IBookingContacts) => state.event.contacts[field];
export const transferStatusSelector = (state: IState, status: RuntimeStatuses) => state.event.transferStatus === status;
export const planParamsSelector = (state: IState) => state.event.params;
export const tripFieldsSelector = (state: IState) => state.dashboard.trip ?? state.dashboard;
export const bookingIdSelector = (state: IState) => eventSourceSelector(state)?.bookingId ?? null;
export const groupTransferSelector = (state: IState) => eventDataSelector(state)?.groupTransfer;

export const transferRequestSelector = (state: IState) => groupTransferSelector(state)?.myRequest;

export const isSavingSelector = (state: IState) => (
    bookingStatusSelector(state, RuntimeStatuses.Loading) || transferStatusSelector(state, RuntimeStatuses.Loading));

export const isEventBusySelector = (state: IState) => isEventLoadingSelector(state) || isSavingSelector(state);

export const planFormTripSelector = createSelector(
    eventSelector,
    tripFieldsSelector,
    groupTransferSelector,
    (event, fields, transfer) => event && {
        fields,
        city: event.city,
        stops: transfer?.status === 'confirmed'
            ? transfer.stops.map((stop) => stop.city)
            : undefined,
    },
);

export const isExplicitSelector = (state: IState) => bookingIdSelector(state) !== null || state.event.isExplicit;

export const tripSelector = createSelector(
    eventDataSelector,
    (data) => data?.plan && {
        ...data.event,
        ...data.plan,
    },
);

export const tripOptionsSelector = (state: IState) => tripSelector(state)?.route?.options;

export const documentsSelector = createSelector(
    tripSelector,
    (trip) => trip
        ? getTripDocuments(trip)
        : [],
);

export const isEditingSelector = (state: IState) => (
    !planParamsSelector(state) || Boolean(eventErrorSelector(state)) || !tripSelector(state));

export const shouldRefreshSelector = (state: IState) => (
    Boolean(planParamsSelector(state) && groupTransferSelector(state)) && !isSavingSelector(state));

export const transferStopSelector = (state: IState) => {
    const transfer = groupTransferSelector(state);
    const city = transfer?.myRequest?.city ?? state.event.transferCity ?? tripFieldsSelector(state).origin;

    return transfer?.stops.find((stop) => stop.city === city) ?? transfer?.stops[0];
};

export const transferPeopleSelector = (state: IState) => {
    const people = groupTransferSelector(state)?.myRequest?.people ?? tripFieldsSelector(state).people;

    return state.event.transferPeople ?? String(people);
};

export const transferTotalSelector = (state: IState) => (
    groupTransferSelector(state)?.stops.reduce((sum, stop) => sum + stop.passengers, 0) ?? 0);

export const urgentTransferSelector = (state: IState) => {
    const data = eventDataSelector(state);
    const timing = data?.plan?.route?.timing ?? data?.timing;

    return Boolean(timing && timing.margin < 0);
};

export const tripBudgetSelector = (state: IState) => bookingIdSelector(state) !== null
    ? eventDataSelector(state)?.budget?.toString() ?? ''
    : tripFieldsSelector(state).budget;

export const choicesSelector = (state: IState) => bookingIdSelector(state) === null
    ? eventDataSelector(state)?.choices
    : null;

export const bookingTripSelector = (state: IState) => {
    const trip = tripSelector(state);

    if (!trip || (trip.hasTicket && !trip.route)) return null;

    return trip;
};

export const isTransferSelectionRequiredSelector = (state: IState) => (
    Boolean(tripOptionsSelector(state)?.service) && !isExplicitSelector(state));

export const isBookingAllowedSelector = (state: IState) => (
    Boolean(bookingTripSelector(state))
    && bookingIdSelector(state) === null
    && !isEditingSelector(state)
    && !isTransferSelectionRequiredSelector(state));

export const isTransferAvailableSelector = (state: IState) => {
    const data = eventDataSelector(state);
    const { origin } = tripFieldsSelector(state);

    return bookingIdSelector(state) === null && origin !== data?.event.city
        && Boolean(groupTransferSelector(state)?.stops.some((stop) => stop.city === origin));
};

export const planErrorMessageSelector = (state: IState) => {
    const error = eventErrorSelector(state);

    if (error) return error.message ?? 'Не удалось рассчитать поездку. Попробуйте ещё раз.';

    return eventDataSelector(state)?.issue?.message;
};

export const isIncompleteSelector = (state: IState) => {
    const code = eventDataSelector(state)?.issue?.code;

    return Boolean(eventErrorSelector(state)) || code === 'NO_ROUTE' || code === 'INCOMPLETE';
};

export const showTransferFirstSelector = (state: IState) => {
    const route = tripSelector(state)?.route;

    return Boolean(route && route.eveningMargin < 0);
};

export const showMissedConnectionSelector = (state: IState) => (
    showTransferFirstSelector(state) && !isExplicitSelector(state));

export const openTransferSelector = (state: IState) => Boolean(eventSourceSelector(state)?.openRequest);

export const isTransferVisibleSelector = (state: IState) => (
    urgentTransferSelector(state) || groupTransferSelector(state)?.status === 'confirmed');
