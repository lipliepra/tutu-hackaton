import {
    useOutlet,
    useParams,
} from 'react-router';

import { useParamsSelector } from '../../../common/hooks/useParamSelector';
import { store } from '../../../store';
import { EventsPage } from '../components/EventsPage';
import { eventsReducers } from '../redux/reducers';
import { tripSelectionSelector } from '../redux/store/selectors';
import { useInitEvents } from '../hooks';

store.addModule('events', eventsReducers);

export default () => {
    const { entityId } = useParams();

    const selection = useParamsSelector(tripSelectionSelector, entityId);

    const event = useOutlet(selection);

    useInitEvents();

    return event ?? <EventsPage />;
};
