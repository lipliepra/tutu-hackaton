import { isDateRangeValid } from './isDateRangeValid';
import {
    type TSearchField,
    type TSearchFields,
} from '../types';

export const isDateOptionDisabled = (field: TSearchField, value: string, dates: Pick<TSearchFields, 'departureFrom' | 'returnBy'>) => {
    if (field === 'departureFrom') return !isDateRangeValid(value, dates.returnBy);
    if (field === 'returnBy') return !isDateRangeValid(dates.departureFrom, value);

    return false;
};
