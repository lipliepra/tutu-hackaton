import { type FC } from 'react';

import { Typography } from '../../../../common/components/Typography';
import {
    HEADING_2_PROPS,
    PARAGRAPH_TEXT_PROPS,
} from '../../../../common/constants/typography';
import styles from '../../index.module.scss';
import { TripDetails } from './TripDetails';
import { TripDocuments } from './TripDocuments';

export const ConfirmedBooking: FC = () => (
    <section
        aria-labelledby='booking-title'
        className={styles.booking}
    >
        <div
            className={styles.confirmed}
            role='status'
        >
            <Typography
                {...HEADING_2_PROPS}
                id='booking-title'
            >
                Бронирование оформлено
            </Typography>

            <Typography {...PARAGRAPH_TEXT_PROPS}>
                Маршрут и документы доступны в разделе «Мои поездки».
            </Typography>
        </div>

        <TripDocuments />

        <TripDetails />
    </section>
);
