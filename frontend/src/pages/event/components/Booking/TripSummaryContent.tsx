import { type FC } from 'react';
import { useSelector } from 'react-redux';

import {
    showMissedConnectionSelector,
    tripSelector,
} from '../../redux/store/selectors';
import { MissedConnection } from './MissedConnection';
import { TripFacts } from './TripFacts';

export const TripSummaryContent: FC = () => {
    const trip = useSelector(tripSelector);
    const missed = useSelector(showMissedConnectionSelector);

    if (!trip?.route) return null;

    const { route } = trip;

    if (missed) {
        return (
            <MissedConnection
                route={route}
                trip={trip}
            />
        );
    }

    return (
        <TripFacts
            route={route}
            trip={trip}
        />
    );
};
