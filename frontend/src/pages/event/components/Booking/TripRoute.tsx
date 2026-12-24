import { type FC } from 'react';
import { useSelector } from 'react-redux';

import {
    choicesSelector,
    tripSelector,
} from '../../redux/store/selectors';
import { Itinerary } from './Itinerary';
import { LocalEvent } from './LocalEvent';

export const TripRoute: FC = () => {
    const trip = useSelector(tripSelector);
    const choices = useSelector(choicesSelector);

    if (!trip) return null;

    const { route } = trip;

    if (!route) return <LocalEvent trip={trip} />;

    return (
        <Itinerary
            choices={choices}
            route={route}
            trip={trip}
        />
    );
};
