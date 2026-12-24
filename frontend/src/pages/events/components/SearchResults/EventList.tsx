import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { ResultCard } from '../../../../common/components/ResultCard';
import styles from '../../index.module.scss';
import { visibleEventsSelector } from '../../redux/store/selectors';

export const EventList: FC = () => {
    const events = useSelector(visibleEventsSelector);

    return (
        <ul className={styles.list}>
            {events.map((event) => (
                <li key={event.id}>
                    <ResultCard event={event} />
                </li>
            ))}
        </ul>
    );
};
