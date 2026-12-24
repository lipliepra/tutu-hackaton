import {
    type ChangeEventHandler,
    type FC,
} from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import { INLINE_TEXT_PROPS } from '../../../../common/constants/typography';
import { useActions } from '../../../../common/hooks/useActions';
import { formatPrice } from '../../../../common/utils/formatTravel';
import { plannerActions } from '../../redux/actions';
import { choicesSelector } from '../../redux/store/selectors';
import { type ILegSelectProps } from '../../types';

export const LegSelect: FC<ILegSelectProps> = ({
    route,
    leg,
}) => {
    const choices = useSelector(choicesSelector);
    const { setTripOptions } = useActions(plannerActions);

    const { options } = route;

    if (!choices || options.service) return null;

    const outbound = leg === 'outbound';
    const times = outbound
        ? choices.departures
        : choices.returns;

    if (!Array.isArray(times) || times.length < 2) return null;

    const field = outbound
        ? 'departure'
        : 'returnDeparture';

    const handleChange: ChangeEventHandler<HTMLSelectElement> = (event) => {
        setTripOptions({
            ...options,
            [field]: event.target.value,
        });
    };

    return (
        <label>
            <Typography {...INLINE_TEXT_PROPS}>
                {outbound
                    ? 'Рейс туда'
                    : 'Рейс обратно'}
            </Typography>

            <select
                onChange={handleChange}
                value={options[field]}
            >
                {times.map((time) => (
                    <option
                        key={time}
                        value={time}
                    >
                        {`${route.mode} · ${time} · ${formatPrice(route[leg].price)} за чел.`}
                    </option>
                ))}
            </select>
        </label>
    );
};
