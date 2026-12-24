import { type FC } from 'react';

import { useSearchField } from '../../hooks';
import { SearchField } from './SearchField';

export const QueryField: FC = () => {
    const field = useSearchField('query');

    return (
        <SearchField label='Что ищем'>
            <input
                {...field}
                placeholder='Название'
                type='search'
            />
        </SearchField>
    );
};
