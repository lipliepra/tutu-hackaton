import { createSelector } from '@reduxjs/toolkit';

import { RuntimeStatuses } from '../../../../common/enums/statuses';
import { type IEventSearchItem } from '../../../../common/types/events';
import { filterEventsByCategory } from '../../../../common/utils/filterEventsByCategory';
import {
    getTripParams,
    type ITripSelection,
} from '../../../../modules/dashboard/getTripParams';
import { DESTINATIONS } from '../../../../modules/dashboard/searchOptions';
import {
    type IState,
    type TTripFormat,
} from '../../types';

export const eventsStatusSelector = (state: IState, status: RuntimeStatuses) => state.events.status === status;
export const categorySelector = (state: IState) => state.events.category;
export const formatSelector = (state: IState) => state.events.format;
export const ticketSelector = (state: IState) => state.dashboard.hasTicket;
export const submittedSearchSelector = (state: IState) => state.events.submittedSearch;
export const eventsSelector = (state: IState) => state.events.list;

const eventByIdSelector = (state: IState, id?: string) => id
    ? eventsSelector(state).find((event) => event.id === id)
    : undefined;

export const visibleEventsSelector = createSelector(
    eventsSelector,
    categorySelector,
    filterEventsByCategory,
);

export const eventsCountSelector = (state: IState) => visibleEventsSelector(state).length;

export const isShowNothingFoundSelector = (state: IState) => (
    eventsStatusSelector(state, RuntimeStatuses.Ready) && !eventsCountSelector(state));

export const eventsRequestParamsSelector = (state: IState) => {
    const {
        destination,
        query,
    } = state.dashboard;

    return {
        ...getTripParams(state.dashboard),
        format: formatSelector(state),
        destination: destination === DESTINATIONS[0]
            ? undefined
            : destination,
        query: query.trim() || undefined,
    };
};

const selectedOptions = (format: TTripFormat, event: IEventSearchItem) => {
    const options = event.route?.options;

    if (format === 'overnight') return options;

    // Если трансфер дороже отеля, сохраняем вечерний вариант из выдачи.
    // Бронирование откроется только после явного выбора подтверждённого рейса.
    if (format === 'evening' && options?.service) {
        return {
            service: options.service,
            departure: options.departure,
        };
    }

    return undefined;
};

export const tripSelectionSelector = createSelector(
    eventByIdSelector,
    submittedSearchSelector,
    formatSelector,
    (event, fields, format): ITripSelection | undefined => {
        if (!event || !fields) return undefined;

        return {
            fields, options: selectedOptions(format, event),
        };
    },
);
