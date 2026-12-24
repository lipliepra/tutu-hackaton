import { shallowEqual } from 'react-redux';
import { createSelector } from '@reduxjs/toolkit';

import { RuntimeStatuses } from '../../../../common/enums/statuses';
import { filterEventsByCategory } from '../../../../common/utils/filterEventsByCategory';
import { getSearchParams } from '../../../../modules/dashboard/utils/getSearchParams';
import { type IState } from '../../types';

const matchingTripsSelector = createSelector(
    (state: IState) => state.dashboard,
    (state: IState) => state.events?.lastSearch,
    (fields, search) => {
        if (!search || !shallowEqual(getSearchParams(fields), getSearchParams(search.fields))) return undefined;

        return search.list;
    },
);

export const featuredTripSelector = (state: IState, id: string) => (
    matchingTripsSelector(state)?.find((trip) => trip.id === id));

export const mainStatusSelector = (state: IState, status: RuntimeStatuses) => (
    state.main.status === status);

export const isMainLoadingSelector = (state: IState) => (
    mainStatusSelector(state, RuntimeStatuses.BeforeInitial) || mainStatusSelector(state, RuntimeStatuses.Loading));

export const categorySelector = (state: IState) => state.main.category;
export const featuredEventsSelector = (state: IState) => state.main.featuredEvents;

export const visibleEventsSelector = createSelector(
    featuredEventsSelector,
    categorySelector,
    filterEventsByCategory,
);

export const isShowNothingFoundSelector = (state: IState) => (
    mainStatusSelector(state, RuntimeStatuses.Ready) && !visibleEventsSelector(state).length);
