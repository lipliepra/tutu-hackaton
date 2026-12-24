import {
    type ChangeEventHandler,
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
} from 'react';
import { useSelector } from 'react-redux';
import {
    useLocation,
    useOutletContext,
    useParams,
} from 'react-router';

import { useActions } from '../../common/hooks/useActions';
import { useParamsSelector } from '../../common/hooks/useParamSelector';
import { type ITripSelection } from '../../modules/dashboard/types';
import {
    bookingActions,
    eventPageActions,
} from './redux/actions';
import {
    contactFieldSelector,
    shouldRefreshSelector,
    validateContactsSelector,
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

    const validate = useSelector(validateContactsSelector);
    const [invalid, setInvalid] = useState(false);

    const input = useRef<HTMLInputElement>(null);
    const { setContactField } = useActions(bookingActions);

    const handleChange: ChangeEventHandler<HTMLInputElement> = (event) => {
        setContactField({
            field,
            value: event.currentTarget.value,
        });
    };

    useLayoutEffect(() => {
        setInvalid(validate && Boolean(input.current && !input.current.validity.valid));
    }, [
        validate,
        value,
    ]);

    return {
        name: field,
        ref: input,
        'aria-invalid': invalid,
        'aria-describedby': invalid
            ? `error-${field}`
            : undefined,
        value,
        onChange: handleChange,
    };
};
