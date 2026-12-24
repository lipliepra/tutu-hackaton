import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../common/components/Typography';
import { PARAGRAPH_TEXT_PROPS } from '../../../common/constants/typography';
import {
    TextPatterns,
    TextTags,
} from '../../../common/enums/common';
import { BookingList } from './BookingList';
import { hasBookingsSelector } from '../redux/store/selectors';

export const BookedTrips: FC = () => {
    const hasBookings = useSelector(hasBookingsSelector);

    if (!hasBookings) return null;

    return (
        <section aria-labelledby='booked-trips'>
            <Typography
                id='booked-trips'
                pattern={TextPatterns.Inherit}
                tagName={TextTags.Heading2}
            >
                Оформленные поездки
            </Typography>

            <Typography {...PARAGRAPH_TEXT_PROPS}>
                Откройте поездку, чтобы посмотреть маршрут, билеты и ваучеры.
            </Typography>

            <BookingList />
        </section>
    );
};
