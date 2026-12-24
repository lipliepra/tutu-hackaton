import { API_CONTROLLER } from '../../../api/controller';
import { RuntimeStatuses } from '../../../common/enums/statuses';
import { onCatch } from '../../../common/utils/onCatch';
import { ENDPOINTS } from './endpoints';
import {
    resetMain,
    setCategory,
    setFeaturedEvents,
    setMainStatus,
} from './reducers';
import {
    type IGetMainResult,
    type IState,
    type ThunkActionBase,
} from '../types';

// У каждого Redux-стора своя функция getState. Контроллеры остаются вне состояния.
const activeRequests = new WeakMap<() => IState, AbortController>();

const getMainEvents = (): ThunkActionBase => (dispatch, getState) => {
    activeRequests.get(getState)?.abort();

    const controller = new AbortController();

    const { signal } = controller;

    const runFinally = () => {
        if (activeRequests.get(getState) === controller) activeRequests.delete(getState);
    };

    activeRequests.set(getState, controller);
    dispatch(setMainStatus(RuntimeStatuses.Loading));

    API_CONTROLLER.get<IGetMainResult>(ENDPOINTS.main, { signal })
        .then((response) => {
            if (signal.aborted) return;

            const result = response.data.result;

            if (result) {
                dispatch(setFeaturedEvents(result.featuredEvents));
            }

            dispatch(setMainStatus(RuntimeStatuses.Ready));

            runFinally();
        })
        .catch(onCatch({
            dispatch,
            runFinally,
            runError: () => {
                if (signal.aborted) return false;

                return setMainStatus(RuntimeStatuses.Error);
            },
        }));
};

const resetMainPage = (): ThunkActionBase => (dispatch, getState) => {
    activeRequests.get(getState)?.abort();
    activeRequests.delete(getState);

    dispatch(resetMain());
};

export const mainPageActions = {
    getMainEvents,
    resetMainPage,
};

export const featuredEventsActions = {
    getMainEvents,
    setCategory,
};
