import {
    type ChangeEventHandler,
    useEffect,
    useLayoutEffect,
} from 'react';
import { useSelector } from 'react-redux';
import {
    useLocation,
    useOutletContext,
    useParams,
} from 'react-router';

import { useActions } from '../../common/hooks/useActions';
import { useParamsSelector } from '../../common/hooks/useParamSelector';
import { type ITripSelection } from '../../modules/dashboard/getTripParams';
import {
    bookingActions,
    eventPageActions,
} from './redux/actions';
import {
    contactFieldSelector,
    shouldRefreshSelector,
} from './redux/store/selectors';
import { getEventSource } from './utils/getEventSource';
import { type IBookingContacts } from './types';

export const useInitEvent = () => {
    const refresh = useSelector(shouldRefreshSelector);

    const { entityId = '' } = useParams();

    const {
        search,
        state,
    } = useLocation();

    const selection = useOutletContext<ITripSelection | undefined>();

    const {
        initEvent,
        getEvent,
        resetEventPage,
    } = useActions(eventPageActions);

    useLayoutEffect(() => {
        initEvent(getEventSource({
            id: entityId,
            search,
            state,
            selection,
        }));

        return () => { resetEventPage(); };
    }, [
        entityId,
        search,
        state,
        selection,
        initEvent,
        resetEventPage,
    ]);

    useEffect(() => {
        if (!refresh) return;

        window.addEventListener('focus', getEvent);

        return () => { window.removeEventListener('focus', getEvent); };
    }, [
        refresh,
        getEvent,
    ]);
};

export const useContactField = (field: keyof IBookingContacts) => {
    const value = useParamsSelector(contactFieldSelector, field);

    const { setContactField } = useActions(bookingActions);

    const handleChange: ChangeEventHandler<HTMLInputElement> = (event) => {
        setContactField({
            field,
            value: event.currentTarget.value,
        });
    };

    return {
        value,
        onChange: handleChange,
    };
};
