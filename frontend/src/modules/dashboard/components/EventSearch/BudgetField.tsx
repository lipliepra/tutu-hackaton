import { type FC } from 'react';

import { useSearchField } from '../../hooks';
import { SearchField } from './SearchField';

export const BudgetField: FC = () => {
    const field = useSearchField('budget');

    return (
        <SearchField label='Бюджет на всех, ₽'>
            <input
                {...field}
                inputMode='numeric'
                min={1}
                placeholder='Любой'
                step={1}
                type='number'
            />
        </SearchField>
    );
};
