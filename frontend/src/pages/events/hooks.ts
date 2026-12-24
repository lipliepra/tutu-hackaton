import { useEffect } from 'react';
import { useLocation } from 'react-router';

import { RuntimeStatuses } from '../../common/enums/statuses';
import { useActions } from '../../common/hooks/useActions';
import { useParamsSelector } from '../../common/hooks/useParamSelector';
import { eventsPageActions } from './redux/actions';
import { eventsStatusSelector } from './redux/store/selectors';

// Карточка открывается внутри раздела, поэтому возврат к выдаче сохраняет фильтры и результаты.
export const useInitEvents = () => {
    const { resetEventsPage } = useActions(eventsPageActions);

    useEffect(() => () => { resetEventsPage(); }, [resetEventsPage]);
};

export const useInitSearch = () => {
    const isInitial = useParamsSelector(eventsStatusSelector, RuntimeStatuses.BeforeInitial);

    const { getEvents } = useActions(eventsPageActions);

    const { state } = useLocation();

    const searchOnMount = Boolean(state?.searchEvents);

    useEffect(() => {
        if (searchOnMount && isInitial) getEvents();
    }, [
        getEvents,
        isInitial,
        searchOnMount,
    ]);
};
