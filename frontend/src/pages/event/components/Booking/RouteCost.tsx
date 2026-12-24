import {
    type FC,
    Fragment,
} from 'react';

import { formatPrice } from '../../../../common/utils/formatTravel';
import { type IRouteCostProps } from '../../types';
import { DetailRow } from './DetailRow';

export const RouteCost: FC<IRouteCostProps> = ({
    route,
    people,
    accommodationPrice,
}) => (
    <Fragment>
        <DetailRow
            label={`${route.mode} туда`}
            value={formatPrice(route.outbound.price * people)}
        />

        <DetailRow
            label={`${route.mode} обратно`}
            value={formatPrice(route.inbound.price * people)}
        />

        <DetailRow
            label={route.mode === 'Самолёт'
                ? 'Трансферы'
                : 'Пешком'}
            value={route.mode === 'Самолёт'
                ? 'Включены'
                : '0 ₽'}
        />

        {route.stay && (
            <DetailRow
                label={`Отель · ${route.options.nights} × ${formatPrice(route.stay.rate)} × ${people} чел.`}
                value={formatPrice(accommodationPrice * people)}
            />
        )}
    </Fragment>
);
