import { API_CONTROLLER } from '../../../api/controller';
import { RuntimeStatuses } from '../../../common/enums/statuses';
import { onCatch } from '../../../common/utils/onCatch';
import { type IEventResult } from '../../event/types';
import { ENDPOINTS } from './endpoints';
import {
    resetTrips,
    setTrips,
    setTripsStatus,
} from './reducers';
import {
    type IGetTripsResult,
    type IState,
    type ITripTransferRequest,
    type ThunkActionBase,
} from '../types';

const activeRequests = new WeakMap<() => IState, AbortController>();

// В списке поездок может не быть срока. Ошибка уточнения не должна скрывать саму заявку.
const loadDeadline = async (item: ITripTransferRequest, signal: AbortSignal) => {
    if (item.status !== 'collecting' || item.decisionBy) return item;

    try {
        const { data } = await API_CONTROLLER.get<IEventResult>(ENDPOINTS.event(item.event.id), {
            signal,
            params: {
                origin: item.city,
                people: item.people,
            },
            timeout: 5000,
        });

        return {
            ...item,
            decisionBy: data.result?.groupTransfer?.decisionBy,
        };
    } catch {
        return item;
    }
};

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
        .then(async ({ data }) => {
            if (signal.aborted) return;

            const { result } = data;

            if (!result) throw new Error('Нет данных о поездках');

            dispatch(setTrips(result));
            dispatch(setTripsStatus(RuntimeStatuses.Ready));

            const deadlines = result.transferRequests.map((item) => loadDeadline(item, signal));
            const transferRequests = await Promise.all(deadlines);

            if (!signal.aborted && transferRequests.some((item, index) => item !== result.transferRequests[index])) {
                dispatch(setTrips({
                    ...result,
                    transferRequests,
                }));
            }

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
