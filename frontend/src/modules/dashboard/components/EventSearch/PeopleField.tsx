import { type FC } from 'react';

import { GROUP_SIZES } from '../../constants';
import { SearchSelect } from './SearchSelect';

export const PeopleField: FC = () => (
    <SearchSelect
        field='people'
        label='Человек'
        options={GROUP_SIZES}
    />
);
