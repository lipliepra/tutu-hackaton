import { type FC } from 'react';

import { DESTINATIONS } from '../../constants';
import { type IDestinationFieldProps } from '../../types';
import { SearchField } from './SearchField';
import { SearchSelect } from './SearchSelect';

export const DestinationField: FC<IDestinationFieldProps> = ({ city }) => {
    if (city !== undefined) {
        return (
            <SearchField label='Куда'>
                <input
                    value={city}
                    readOnly
                />
            </SearchField>
        );
    }

    return (
        <SearchSelect
            field='destination'
            label='Куда'
            options={DESTINATIONS}
        />
    );
};
