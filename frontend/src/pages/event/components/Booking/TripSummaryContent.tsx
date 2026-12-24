import {
    type FC,
    Fragment,
} from 'react';
import { useSelector } from 'react-redux';

import {
    hasMissedConnectionSelector,
    tripSelector,
} from '../../redux/store/selectors';
import { MissedConnection } from './MissedConnection';
import { TripFacts } from './TripFacts';

export const TripSummaryContent: FC = () => {
    const trip = useSelector(tripSelector);
    const missed = useSelector(hasMissedConnectionSelector);

    if (!trip?.route) return null;

    const { route } = trip;

    return (
        <Fragment>
            <TripFacts
                route={route}
                trip={trip}
            />

            {missed && <MissedConnection route={route} />}
        </Fragment>
    );
};
