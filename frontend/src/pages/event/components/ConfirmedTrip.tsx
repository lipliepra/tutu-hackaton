import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { NothingFoundPage } from '../../../common/pages/NothingFoundPage';
import styles from '../index.module.scss';
import { ConfirmedBooking } from './Booking/ConfirmedBooking';
import { EventIntro } from './EventIntro';
import { tripSelector } from '../redux/store/selectors';

export const ConfirmedTrip: FC = () => {
    const trip = useSelector(tripSelector);

    if (!trip) return <NothingFoundPage />;

    return (
        <main className={styles.page}>
            <div className={styles.compact}>
                <EventIntro />
            </div>

            <ConfirmedBooking />
        </main>
    );
};
