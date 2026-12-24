import { ORIGINS } from '../constants';
import { type ITripForm } from '../types';

export const getOrigins = (trip?: ITripForm) => {
    if (!trip) return ORIGINS;

    return Array.from(new Set([
        ...ORIGINS,
        trip.fields.origin,
        ...trip.stops ?? [],
    ]));
};
