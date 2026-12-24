import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { useActions } from '../../../../common/hooks/useActions';
import { TRIP_FORMATS } from '../../constants';
import { plannerActions } from '../../redux/actions';
import {
    isExplicitSelector,
    tripOptionsSelector,
} from '../../redux/store/selectors';
import { type ITripFormatProps } from '../../types';
import { FormatInfo } from './FormatInfo';

export const TripFormat: FC<ITripFormatProps> = ({ option }) => {
    const current = useSelector(tripOptionsSelector);
    const explicit = useSelector(isExplicitSelector);

    const { setTripOptions } = useActions(plannerActions);

    const {
        nights,
        issue,
        options,
    } = option;

    const selected = current?.nights === nights && current?.service === options?.service;
    const direct = options?.service === 'transfer';

    return (
        <button
            aria-pressed={selected && (!direct || explicit)}
            disabled={Boolean(issue)}
            onClick={() => { setTripOptions(options); }}
            type='button'
        >
            <strong>
                {direct
                    ? 'Трансфер'
                    : TRIP_FORMATS[nights]}
            </strong>

            <FormatInfo
                option={option}
                selected={selected && explicit}
            />
        </button>
    );
};
