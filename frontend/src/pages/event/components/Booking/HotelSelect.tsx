import {
    type ChangeEventHandler,
    type FC,
} from 'react';

import { Typography } from '../../../../common/components/Typography';
import { INLINE_TEXT_PROPS } from '../../../../common/constants/typography';
import { useActions } from '../../../../common/hooks/useActions';
import { formatPrice } from '../../../../common/utils/formatTravel';
import { plannerActions } from '../../redux/actions';
import { type IHotelSelectProps } from '../../types';

export const HotelSelect: FC<IHotelSelectProps> = ({
    hotels,
    options,
}) => {
    const { setTripOptions } = useActions(plannerActions);

    const handleChange: ChangeEventHandler<HTMLSelectElement> = (event) => {
        setTripOptions({
            ...options,
            hotel: Number(event.target.value),
        });
    };

    return (
        <label>
            <Typography {...INLINE_TEXT_PROPS}>Выбрать отель</Typography>

            <select
                onChange={handleChange}
                value={options.hotel}
            >
                {hotels.map(({
                    name,
                    rate,
                    issue,
                }, hotel) => (
                    <option
                        disabled={Boolean(issue)}
                        key={name}
                        value={hotel}
                    >
                        {`${name} · ${formatPrice(rate)} за ночь${issue
                            ? ' · вне бюджета'
                            : ''}`}
                    </option>
                ))}
            </select>
        </label>
    );
};
