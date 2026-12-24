import { API_CONTROLLER } from '../../../api/controller';
import { RuntimeStatuses } from '../../../common/enums/statuses';
import { type TNullable } from '../../../common/types/common';
import { type TCategory } from '../../../common/types/events';
import { createRequestManager } from '../../../common/utils/createRequestManager';
import { onCatch } from '../../../common/utils/onCatch';
import { dashboardSlice } from '../../../modules/dashboard/redux/dashboardSlice';
import { ENDPOINTS } from './endpoints';
import {
    resetEvents,
    setCategory,
    setEvents,
    setEventsStatus,
    setFormat,
    startSearch,
} from './reducers';
import {
    eventsRequestParamsSelector,
    eventsStatusSelector,
} from './store/selectors';
import {
    type IGetEventsResult,
    type IState,
    type ThunkActionBase,
    type TTripFormat,
} from '../types';

const requests = createRequestManager<IState>();

const getEvents = (): ThunkActionBase => (dispatch, getState) => {
    const state = getState();
    const params = eventsRequestParamsSelector(state);

    const {
        signal,
        runFinally,
    } = requests.start(getState);

    dispatch(startSearch(state.dashboard));

    const config = {
        params,
        signal,
    };

    API_CONTROLLER.get<IGetEventsResult>(ENDPOINTS.events, config)
        .then((response) => {
            if (signal.aborted) return;

            const result = response.data.result;

            if (result) {
                dispatch(setEvents(result.list));
            }

            dispatch(setEventsStatus(RuntimeStatuses.Ready));

            runFinally();
        })
        .catch(onCatch({
            dispatch,
            runFinally,
            runError: () => {
                if (signal.aborted) return false;

                return setEventsStatus(RuntimeStatuses.Error);
            },
        }));
};

const resetEventsPage = (): ThunkActionBase => (dispatch, getState) => {
    requests.abort(getState);
    dispatch(resetEvents());
};

const selectCategory = (category: TNullable<TCategory>): ThunkActionBase => (dispatch, getState) => {
    dispatch(setCategory(category));

    if (eventsStatusSelector(getState(), RuntimeStatuses.BeforeInitial)) {
        dispatch(getEvents());
    }
};

const selectFormat = (format: TTripFormat): ThunkActionBase => (dispatch) => {
    dispatch(setFormat(format));
    dispatch(getEvents());
};

const selectTicket = (hasTicket: boolean): ThunkActionBase => (dispatch) => {
    dispatch(dashboardSlice.actions.setHasTicket(hasTicket));
    dispatch(getEvents());
};

export const eventsPageActions = {
    getEvents,
    resetEventsPage,
};

export const searchResultsActions = {
    selectCategory,
    selectFormat,
    selectTicket,
};
