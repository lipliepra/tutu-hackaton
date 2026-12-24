import { API_CONTROLLER } from '../../../api/controller';
import { RuntimeStatuses } from '../../../common/enums/statuses';
import { onCatch } from '../../../common/utils/onCatch';
import { ENDPOINTS } from './endpoints';
import {
    resetTrips,
    setTrips,
    setTripsStatus,
} from './reducers';
import {
    type IGetTripsResult,
    type IState,
    type ThunkActionBase,
} from '../types';

const activeRequests = new WeakMap<() => IState, AbortController>();

const getTrips = (): ThunkActionBase => (dispatch, getState) => {
    activeRequests.get(getState)?.abort();

    const controller = new AbortController();

    const { signal } = controller;

    const runFinally = () => {
        if (activeRequests.get(getState) === controller) activeRequests.delete(getState);
    };

    activeRequests.set(getState, controller);
    dispatch(setTripsStatus(RuntimeStatuses.Loading));

    API_CONTROLLER.get<IGetTripsResult>(ENDPOINTS.trips, { signal })
        .then((response) => {
            if (signal.aborted) return;

            const result = response.data.result;

            if (result) {
                dispatch(setTrips(result));
            }

            dispatch(setTripsStatus(RuntimeStatuses.Ready));

            runFinally();
        })
        .catch(onCatch({
            dispatch,
            runFinally,
            runError: () => {
                if (signal.aborted) return false;

                return setTripsStatus(RuntimeStatuses.Error);
            },
        }));
};

const resetTripsPage = (): ThunkActionBase => (dispatch, getState) => {
    activeRequests.get(getState)?.abort();
    activeRequests.delete(getState);

    dispatch(resetTrips());
};

export const tripsPageActions = {
    getTrips,
    resetTripsPage,
};
