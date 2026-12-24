import { DATE_VALUES } from '../constants';
import { type TSearchFields } from '../types';

export const getTripParams = ({
    origin,
    departureFrom,
    returnBy,
    people,
    hasTicket,
    budget,
}: TSearchFields) => ({
    origin,
    departureFrom: DATE_VALUES.get(departureFrom),
    returnBy: DATE_VALUES.get(returnBy),
    people: Number(people),
    hasTicket: hasTicket || undefined,
    budget: budget === ''
        ? undefined
        : Number(budget),
});
