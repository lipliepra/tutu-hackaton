import { type FC } from 'react';

import { useSearchField } from '../../hooks';
import { type ISearchSelectProps } from '../../types';
import { SearchField } from './SearchField';

export const SearchSelect: FC<ISearchSelectProps> = ({
    field,
    label,
    options,
}) => {
    const select = useSearchField(field);

    return (
        <SearchField label={label}>
            <select {...select}>
                {options.map((option) => <option key={option}>{option}</option>)}
            </select>
        </SearchField>
    );
};
