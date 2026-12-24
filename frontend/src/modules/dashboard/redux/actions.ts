import { type ThunkActionBaseCommon } from '../../../common/types/api';
import { dashboardSlice } from './reducers';
import {
    searchFieldsSelector,
    tripFieldsSelector,
} from './store/selectors';
import { isDateOptionDisabled } from '../utils/isDateOptionDisabled';
import { type ISearchFieldChange } from '../types';

const {
    setSearchField,
    setTripFields,
} = dashboardSlice.actions;

const changeSearchField = (change: ISearchFieldChange): ThunkActionBaseCommon => (dispatch, getState) => {
    const state = getState();

    const {
        field,
        value,
    } = change;

    if (isDateOptionDisabled(field, value, searchFieldsSelector(state))) return;

    const trip = tripFieldsSelector(state);

    if (trip) {
        dispatch(setTripFields({
            ...trip,
            [field]: value,
        }));

        return;
    }

    dispatch(setSearchField(change));
};

const changeTripTicket = (hasTicket: boolean): ThunkActionBaseCommon => (dispatch, getState) => {
    const trip = tripFieldsSelector(getState());

    if (!trip) return;

    dispatch(setTripFields({
        ...trip,
        hasTicket,
    }));
};

export const dashboardActions = {
    changeSearchField,
    changeTripTicket,
};
