import { DATE_VALUES } from '../constants';

export const isDateRangeValid = (departureFrom: string, returnBy: string) => {
    const start = DATE_VALUES.get(departureFrom);
    const end = DATE_VALUES.get(returnBy);

    return !start || !end || start <= end;
};
