import { type FC } from 'react';
import { parseISO } from 'date-fns';

import { dateWithYearFormat } from '../../../../common/constants/formats';
import { type ITicketPointProps } from '../../types';

export const TicketPoint: FC<ITicketPointProps> = ({
    label,
    point,
    y,
}) => (
    <g transform={`translate(26 ${y})`}>
        <text
            fill='#626579'
            fontSize='15'
        >
            {label}
        </text>

        <text
            fontSize='21'
            fontWeight='bold'
            y='29'
        >
            {`${dateWithYearFormat.format(parseISO(point.time))} · ${point.time.slice(11)}`}
        </text>

        <text
            fontSize='16'
            y='54'
        >
            {point.detail}
        </text>
    </g>
);
