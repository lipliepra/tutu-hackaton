import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import {
    HEADING_2_PROPS,
    PARAGRAPH_TEXT_PROPS,
} from '../../../../common/constants/typography';
import { getConditions } from '../../../../modules/dashboard/utils/getConditions';
import styles from '../../index.module.scss';
import {
    tripFieldsSelector,
    tripSelector,
} from '../../redux/store/selectors';
import { BookingShareTrip } from './BookingShareTrip';
import { BookingTicketSwitch } from './BookingTicketSwitch';
import { EditTripButton } from './EditTripButton';

export const BookingHeading: FC = () => {
    const trip = useSelector(tripSelector);
    const fields = useSelector(tripFieldsSelector);
    const summary = getConditions(fields);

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
                    {[`${trip.origin} → ${trip.city}`,
                        `${trip.people} чел.`,
                        summary].filter(Boolean).join(' · ')}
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
