import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import { INLINE_TEXT_PROPS } from '../../../../common/constants/typography';
import {
    DATE_LABELS,
    DATES,
} from '../../constants';
import { useSearchField } from '../../hooks';
import styles from '../../index.module.scss';
import { searchDatesSelector } from '../../redux/store/selectors';
import { type IDateFieldProps } from '../../types';
import { isDateOptionDisabled } from '../../utils/isDateOptionDisabled';
import { isDateRangeValid } from '../../utils/isDateRangeValid';
import { SearchField } from './SearchField';

export const DateField: FC<IDateFieldProps> = ({ field }) => {
    const select = useSearchField(field);
    const dates = useSelector(searchDatesSelector);
    const isReturn = field === 'returnBy';
    const invalid = isReturn && !isDateRangeValid(dates.departureFrom, dates.returnBy);

    return (
        <SearchField label={DATE_LABELS[field]}>
            <select
                {...select}
                aria-invalid={invalid}
                aria-label={DATE_LABELS[field]}
                aria-describedby={isReturn
                    ? 'return-hint'
                    : undefined}
            >
                {DATES.map((date) => (
                    <option
                        disabled={isDateOptionDisabled(field, date, dates)}
                        key={date}
                    >
                        {date}
                    </option>
                ))}
            </select>

            {isReturn && (
                <Typography
                    {...INLINE_TEXT_PROPS}
                    id='return-hint'
                    className={invalid
                        ? styles.validation
                        : styles.hint}
                >
                    {invalid
                        ? 'Дата возврата не может быть раньше выезда'
                        : 'До конца выбранного дня'}
                </Typography>
            )}
        </SearchField>
    );
};
