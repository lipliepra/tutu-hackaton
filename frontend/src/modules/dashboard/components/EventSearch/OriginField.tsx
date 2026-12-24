import { type FC } from 'react';

import { type IOriginFieldProps } from '../../types';
import { getOrigins } from '../../utils/getOrigins';
import { SearchSelect } from './SearchSelect';

export const OriginField: FC<IOriginFieldProps> = ({ trip }) => (
    <SearchSelect
        field='origin'
        label='Откуда'
        options={getOrigins(trip)}
    />
);
