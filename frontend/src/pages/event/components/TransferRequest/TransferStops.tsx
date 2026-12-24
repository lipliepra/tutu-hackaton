import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import {
    INLINE_TEXT_PROPS,
    STRONG_TEXT_PROPS,
} from '../../../../common/constants/typography';
import {
    formatDateTime,
    formatPassengerCount,
} from '../../../../common/utils/formatTravel';
import {
    eventSelector,
    groupTransferSelector,
    transferStopSelector,
} from '../../redux/store/selectors';
import { type ITransferStopsProps } from '../../types';
import { getTransferStops } from '../../utils/getTransferStops';

export const TransferStops: FC<ITransferStopsProps> = ({
    returning,
    expanded,
}) => {
    const event = useSelector(eventSelector);
    const transfer = useSelector(groupTransferSelector);
    const selected = useSelector(transferStopSelector);

    if (!transfer || !event || !selected) return null;

    const points = getTransferStops(transfer, event.venue, returning);

    return (
        <ol aria-label={returning
            ? 'Обратный маршрут трансфера'
            : 'Маршрут трансфера к площадке'}
        >
            {points.map((point) => (
                <li
                    aria-current={point.name === selected.city}
                    key={point.name}
                >
                    <Typography {...STRONG_TEXT_PROPS}>{point.name}</Typography>

                    <Typography {...INLINE_TEXT_PROPS}>
                        {point.count === null
                            ? 'Площадка'
                            : formatPassengerCount(point.count)}
                    </Typography>

                    {expanded && (
                        <time dateTime={point.time}>
                            <Typography {...INLINE_TEXT_PROPS}>
                                {formatDateTime(point.time)}
                            </Typography>
                        </time>
                    )}
                </li>
            ))}
        </ol>
    );
};
