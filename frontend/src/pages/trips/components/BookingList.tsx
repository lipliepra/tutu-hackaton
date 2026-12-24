import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { ResultCard } from '../../../common/components/ResultCard';
import { bookingsSelector } from '../redux/store/selectors';

export const BookingList: FC = () => {
    const bookings = useSelector(bookingsSelector);

    return (
        <ul>
            {bookings.map(({
                bookingId,
                trip,
            }) => (
                <li key={bookingId}>
                    <ResultCard
                        bookingId={bookingId}
                        event={trip}
                    />
                </li>
            ))}
        </ul>
    );
};
