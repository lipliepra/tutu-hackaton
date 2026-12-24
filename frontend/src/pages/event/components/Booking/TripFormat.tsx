import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { useActions } from '../../../../common/hooks/useActions';
import { TRIP_FORMATS } from '../../constants';
import { plannerActions } from '../../redux/actions';
import {
    isExplicitSelector,
    selectionSelector,
    tripOptionsSelector,
} from '../../redux/store/selectors';
import { type ITripFormatProps } from '../../types';
import { FormatInfo } from './FormatInfo';

export const TripFormat: FC<ITripFormatProps> = ({ option }) => {
    const current = useSelector(tripOptionsSelector);
    const explicit = useSelector(isExplicitSelector);

    const selection = useSelector(selectionSelector);
    const {
        setSelection,
        setTripOptions,
    } = useActions(plannerActions);

    const {
        nights,
        issue,
        options,
    } = option;

    const currentFormat = current?.nights === nights && current?.service === options?.service;
    const selected = selection === 'trip' && currentFormat;
    const direct = options?.service === 'transfer';

    const handleClick = () => {
        if (selected && (!direct || explicit)) return;

        if (selection === 'transfer' && currentFormat) {
            setSelection('trip');

            return;
        }

        if (options) setTripOptions(options);
    };

    return (
        <button
            aria-pressed={selected && (!direct || explicit)}
            disabled={Boolean(issue)}
            onClick={handleClick}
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
