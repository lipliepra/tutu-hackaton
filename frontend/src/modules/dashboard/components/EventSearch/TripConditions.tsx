import {
    type FC,
    useRef,
    useState,
} from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import { INLINE_TEXT_PROPS } from '../../../../common/constants/typography';
import styles from '../../index.module.scss';
import { searchFieldsSelector } from '../../redux/store/selectors';
import { getConditions } from '../../utils/getConditions';
import { isDateRangeValid } from '../../utils/isDateRangeValid';
import { BudgetField } from './BudgetField';
import { DateField } from './DateField';

export const TripConditions: FC = () => {
    const fields = useSelector(searchFieldsSelector);
    const [open, setOpen] = useState(false);
    const conditions = useRef<HTMLDivElement>(null);
    const expanded = open || !isDateRangeValid(fields.departureFrom, fields.returnBy);
    const summary = getConditions(fields);
    const toggle = () => { setOpen(!expanded); };

    const revealError = () => {
        setOpen(true);
        window.requestAnimationFrame(() => { conditions.current?.querySelector<HTMLElement>(':invalid')?.focus(); });
    };

    return (
        <div
            className={styles.conditions}
            onInvalid={revealError}
        >
            <div
                className={styles.fields}
                hidden={!expanded}
                id='trip-conditions'
                ref={conditions}
            >
                <DateField field='departureFrom' />

                <DateField field='returnBy' />

                <BudgetField />
            </div>

            <button
                aria-controls='trip-conditions'
                aria-expanded={expanded}
                onClick={toggle}
                type='button'
            >
                Дополнительные условия
            </button>

            {!expanded && summary && <Typography {...INLINE_TEXT_PROPS}>{summary}</Typography>}
        </div>
    );
};
