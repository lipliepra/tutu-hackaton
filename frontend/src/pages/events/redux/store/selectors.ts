import { createSelector } from '@reduxjs/toolkit';

import { RuntimeStatuses } from '../../../../common/enums/statuses';
import { filterEventsByCategory } from '../../../../common/utils/filterEventsByCategory';
import { type ITripSelection } from '../../../../modules/dashboard/types';
import { getSearchParams } from '../../../../modules/dashboard/utils/getSearchParams';
import { type IState } from '../../types';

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

export const suggestionSelector = (state: IState) => state.events.suggestion;

export const eventsRequestParamsSelector = (state: IState) => ({
    ...getSearchParams(state.dashboard),
    format: formatSelector(state),
});

export const tripSelectionSelector = createSelector(
    eventByIdSelector,
    submittedSearchSelector,
    (event, fields): ITripSelection | undefined => {
        if (!event || !fields) return undefined;

        const options = event.route?.options;

        // Переход из выдачи не означает, что пользователь выбрал подтверждённый трансфер.
        return {
            fields,
            options: options?.service
                ? {
                    service: options.service,
                    departure: options.departure,
                }
                : options,
        };
    },
);
