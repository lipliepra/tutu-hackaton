import { API_CONTROLLER } from '../../../api/controller';
import { RuntimeStatuses } from '../../../common/enums/statuses';
import { type TNullable } from '../../../common/types/common';
import { type TCategory } from '../../../common/types/events';
import { createRequestManager } from '../../../common/utils/createRequestManager';
import { filterEventsByCategory } from '../../../common/utils/filterEventsByCategory';
import { onCatch } from '../../../common/utils/onCatch';
import {
    DASHBOARD_INITIAL_STATE,
    dashboardSlice,
} from '../../../modules/dashboard/redux/dashboardSlice';
import { getSearchParams } from '../../../modules/dashboard/utils/getSearchParams';
import { ENDPOINTS } from './endpoints';
import {
    resetEvents,
    setCategory,
    setEvents,
    setEventsStatus,
    setFormat,
    setSuggestion,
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
    type TSearchSuggestion,
    type TTripFormat,
} from '../types';

const requests = createRequestManager<IState>();
const alternatives = createRequestManager<IState>();

const getEvents = (): ThunkActionBase => (dispatch, getState) => {
    const state = getState();
    const params = eventsRequestParamsSelector(state);

    const {
        signal,
        runFinally,
    } = requests.start(getState);

    alternatives.abort(getState);

    dispatch(startSearch(state.dashboard));

    const config = {
        params,
        signal,
    };

    API_CONTROLLER.get<IGetEventsResult>(ENDPOINTS.events, config)
        .then((response) => {
            if (signal.aborted) return;

            const result = response.data.result;

            if (!Array.isArray(result?.list)) throw new Error('Нет данных о маршрутах');

            dispatch(setEvents(result.list));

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
    alternatives.abort(getState);
    dispatch(resetEvents());
};

const selectCategory = (category: TNullable<TCategory>): ThunkActionBase => (dispatch, getState) => {
    if (getState().events.category === category && eventsStatusSelector(getState(), RuntimeStatuses.Ready)) return;

    alternatives.abort(getState);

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

const getAlternative = async (state: IState, key: 'budget' | 'departureFrom' | 'returnBy' | 'format', signal: AbortSignal) => {
    const {
        category,
        submittedSearch,
        format,
    } = state.events;

    if (!submittedSearch) return undefined;

    const params = {
        ...getSearchParams(submittedSearch),
        format,
    };

    if (!params[key]) return undefined;

    const { data } = await API_CONTROLLER.get<IGetEventsResult>(ENDPOINTS.events, {
        signal,
        params: {
            ...params,
            [key]: undefined,
        },
    });

    if (!Array.isArray(data.result?.list)) throw new Error('Нет данных о маршрутах');

    const matches = filterEventsByCategory(data.result.list, category);

    if (!matches.length) return undefined;

    return key === 'budget'
        ? Math.min(...matches.map((event) => event.totalPrice))
        : key;
};

const findSuggestion = async (state: IState, signal: AbortSignal): Promise<TSearchSuggestion> => {
    const {
        list,
        category,
    } = state.events;

    const budget = await getAlternative(state, 'budget', signal);

    if (budget !== undefined) return budget;

    if (list.length && category) return 'category';

    for (const key of ['departureFrom',
        'returnBy',
        'format'] as const) {
        if (signal.aborted) break;

        const suggestion = await getAlternative(state, key, signal);

        if (suggestion) return suggestion;
    }

    return 'edit';
};

const checkAlternatives = (): ThunkActionBase => (dispatch, getState) => {
    const {
        signal,
        runFinally,
    } = alternatives.start(getState);

    dispatch(setSuggestion(undefined));

    findSuggestion(getState(), signal)
        .then((value) => {
            if (signal.aborted) return;

            dispatch(setSuggestion(value));
            runFinally();
        })
        .catch(onCatch({
            dispatch,
            runFinally,
            runError: () => !signal.aborted && setSuggestion('error'),
        }));
};

const applySuggestion = (): ThunkActionBase => (dispatch, getState) => {
    const {
        submittedSearch,
        suggestion,
    } = getState().events;

    if (!submittedSearch || !suggestion) return;

    if (suggestion === 'category') {
        dispatch(selectCategory(null));

        return;
    }

    const fields = { ...submittedSearch };

    if (typeof suggestion === 'number') fields.budget = String(suggestion);

    if (suggestion === 'format') dispatch(setFormat(undefined));

    if (suggestion === 'departureFrom' || suggestion === 'returnBy') fields[suggestion] = DASHBOARD_INITIAL_STATE[suggestion];

    dispatch(dashboardSlice.actions.replaceSearch(fields));
    dispatch(getEvents());
};

const resetFilters = (): ThunkActionBase => (dispatch, getState) => {
    const {
        origin,
        people,
        hasTicket,
    } = getState().dashboard;

    dispatch(dashboardSlice.actions.replaceSearch({
        ...DASHBOARD_INITIAL_STATE,
        origin,
        people,
        hasTicket,
    }));

    dispatch(setCategory(null));
    dispatch(setFormat(undefined));
    dispatch(getEvents());
};

export const eventsPageActions = {
    getEvents,
    resetEventsPage,
};

export const searchResultsActions = {
    resetFilters,
    applySuggestion,
    checkAlternatives,
    selectCategory,
    selectFormat,
    selectTicket,
};
