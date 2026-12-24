import { type FC } from 'react';

import { Typography } from '../../../../common/components/Typography';
import { INLINE_TEXT_PROPS } from '../../../../common/constants/typography';
import { useSearchField } from '../../hooks';
import styles from '../../index.module.scss';
import { SearchField } from './SearchField';

export const BudgetField: FC = () => {
    const field = useSearchField('budget');

    const invalid = Boolean(field.value) && (!Number.isSafeInteger(Number(field.value)) || Number(field.value) < 1);

    return (
        <SearchField label='Бюджет на всех, ₽'>
            <input
                {...field}
                aria-invalid={invalid}
                inputMode='numeric'
                min={1}
                placeholder='Любой'
                step={1}
                type='number'
                aria-describedby={invalid
                    ? 'budget-error'
                    : undefined}
            />

            {invalid && (
                <Typography
                    {...INLINE_TEXT_PROPS}
                    className={styles.validation}
                    id='budget-error'
                >
                    Введите целое число рублей больше нуля
                </Typography>
            )}
        </SearchField>
    );
};
