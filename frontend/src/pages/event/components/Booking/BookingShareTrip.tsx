import { type FC } from 'react';
import { useSelector } from 'react-redux';

import {
    isTransferSelectionRequiredSelector,
    selectionSelector,
    tripFieldsSelector,
    tripSelector,
} from '../../redux/store/selectors';
import { ShareTrip } from './ShareTrip';

export const BookingShareTrip: FC = () => {
    const trip = useSelector(tripSelector);
    const fields = useSelector(tripFieldsSelector);
    const selection = useSelector(selectionSelector);
    const required = useSelector(isTransferSelectionRequiredSelector);

    if (!trip || selection !== 'trip') return null;

    const options = trip.route?.options;

    return (
        <ShareTrip
            fields={fields}
            id={trip.id}
            key={`${fields.hasTicket}:${JSON.stringify(options)}`}
            options={required
                ? undefined
                : options}
        />
    );
};
