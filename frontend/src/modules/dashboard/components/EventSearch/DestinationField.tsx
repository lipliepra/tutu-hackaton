import { type FC } from 'react';

import { DESTINATIONS } from '../../constants';
import { SearchSelect } from './SearchSelect';

export const DestinationField: FC = () => (
    <SearchSelect
        field='destination'
        label='Куда'
        options={DESTINATIONS}
    />
);
