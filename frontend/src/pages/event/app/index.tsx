import { type FC } from 'react';

import { store } from '../../../store';
import { EventContent } from '../components/EventContent';
import { eventReducers } from '../redux/reducers';
import { useInitEvent } from '../hooks';

store.addModule('event', eventReducers);

const EventPage: FC = () => {
    useInitEvent();

    return <EventContent />;
};

export default EventPage;
