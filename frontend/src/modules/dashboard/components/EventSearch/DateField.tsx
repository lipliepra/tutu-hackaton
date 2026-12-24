import { type FC } from 'react';
import { useSelector } from 'react-redux';

import {
    DATE_LABELS,
    DATES,
} from '../../constants';
import { useSearchField } from '../../hooks';
import { searchDatesSelector } from '../../redux/store/selectors';
import { type IDateFieldProps } from '../../types';
import { isDateOptionDisabled } from '../../utils/isDateOptionDisabled';
import { SearchField } from './SearchField';

export const DateField: FC<IDateFieldProps> = ({ field }) => {
    const select = useSearchField(field);
    const dates = useSelector(searchDatesSelector);

    return (
        <SearchField label={DATE_LABELS[field]}>
            <select {...select}>
                {DATES.map((date) => (
                    <option
                        disabled={isDateOptionDisabled(field, date, dates)}
                        key={date}
                    >
                        {date}
                    </option>
                ))}
            </select>
        </SearchField>
    );
};
