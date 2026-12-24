import { createSelector } from '@reduxjs/toolkit';

import { type IRootState } from '../../../../common/types/store';
import { type TSearchField } from '../../types';

// При открытии карточки создаётся отдельный набор полей, при выходе он сбрасывается.
export const tripFieldsSelector = (state: IRootState) => state.dashboard.trip;

export const searchFieldsSelector = (state: IRootState) => tripFieldsSelector(state) ?? state.dashboard;

export const searchFieldSelector = (state: IRootState, field: TSearchField) => searchFieldsSelector(state)[field];

export const hasTicketSelector = (state: IRootState) => searchFieldsSelector(state).hasTicket;

export const searchDatesSelector = createSelector(
    (state: IRootState) => searchFieldSelector(state, 'departureFrom'),
    (state: IRootState) => searchFieldSelector(state, 'returnBy'),
    (departureFrom, returnBy) => ({
        departureFrom,
        returnBy,
    }),
);
