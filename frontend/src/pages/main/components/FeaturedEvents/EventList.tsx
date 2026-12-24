import { type FC } from 'react';
import { useSelector } from 'react-redux';

import styles from '../../index.module.scss';
import { visibleEventsSelector } from '../../redux/store/selectors';
import { type IEventListProps } from '../../types';
import { EventCard } from './EventCard';

export const EventList: FC<IEventListProps> = ({ ref }) => {
    const events = useSelector(visibleEventsSelector);

    return (
        <ul
            aria-label='Ближайшие события'
            className={styles.track}
            ref={ref}
        >
            {events.map((event) => (
                <li key={event.id}>
                    <EventCard event={event} />
                </li>
            ))}
        </ul>
    );
};
