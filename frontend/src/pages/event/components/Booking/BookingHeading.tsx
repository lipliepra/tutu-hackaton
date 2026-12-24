import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import {
    HEADING_2_PROPS,
    PARAGRAPH_TEXT_PROPS,
} from '../../../../common/constants/typography';
import { formatPrice } from '../../../../common/utils/formatTravel';
import styles from '../../index.module.scss';
import {
    tripBudgetSelector,
    tripSelector,
} from '../../redux/store/selectors';
import { BookingShareTrip } from './BookingShareTrip';
import { BookingTicketSwitch } from './BookingTicketSwitch';
import { EditTripButton } from './EditTripButton';

export const BookingHeading: FC = () => {
    const trip = useSelector(tripSelector);
    const budget = useSelector(tripBudgetSelector);

    if (!trip) return null;

    return (
        <div className={styles.heading}>
            <div className={styles.parameters}>
                <Typography
                    {...HEADING_2_PROPS}
                    id='booking-title'
                >
                    Параметры бронирования
                </Typography>

                <Typography {...PARAGRAPH_TEXT_PROPS}>
                    {`${trip.origin} → ${trip.city} · ${trip.people} чел.${budget
                        ? ` · до ${formatPrice(Number(budget))}`
                        : ''}`}
                </Typography>
            </div>

            <div className={styles.bookingActions}>
                <BookingTicketSwitch />

                <BookingShareTrip />

                <EditTripButton />
            </div>
        </div>
    );
};
