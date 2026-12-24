import { type FC } from 'react';
import { useSelector } from 'react-redux';

import {
    isExplicitSelector,
    tripFieldsSelector,
    tripSelector,
} from '../../redux/store/selectors';
import { ShareTrip } from './ShareTrip';

export const BookingShareTrip: FC = () => {
    const trip = useSelector(tripSelector);
    const fields = useSelector(tripFieldsSelector);
    const explicit = useSelector(isExplicitSelector);

    if (!trip) return null;

    const options = trip.route?.options;

    return (
        <ShareTrip
            fields={fields}
            id={trip.id}
            key={`${fields.hasTicket}:${JSON.stringify(options)}`}
            options={explicit
                ? options
                : undefined}
        />
    );
};
