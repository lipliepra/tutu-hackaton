import { type FC } from 'react';

import { formatPrice } from '../../../../common/utils/formatTravel';
import { type ITripDocumentProps } from '../../types';
import { getLabels } from '../../utils/getLabels';
import { TicketPoint } from './TicketPoint';

export const TripDocument: FC<ITripDocumentProps> = ({
    ticket,
    number,
    people,
    ref,
}) => {
    const labels = getLabels(ticket.kind);

    return (
        <svg
            fill='#25293b'
            fontFamily='Arial, sans-serif'
            height='474'
            ref={ref}
            viewBox='0 0 420 474'
            width='420'
        >
            <rect
                fill='white'
                height='474'
                width='420'
            />

            <rect
                fill='#6c27e5'
                height='114'
                width='420'
            />

            <rect
                fill='#cafd49'
                height='24'
                rx='12'
                width='65'
                x='26'
                y='23'
            />

            <text
                fontSize='13'
                fontWeight='bold'
                textAnchor='middle'
                x='58.5'
                y='40'
            >
                БРОНЬ
            </text>

            <text
                fill='white'
                fontSize='16'
                x='102'
                y='41'
            >
                {ticket.title}
            </text>

            <text
                fill='white'
                fontSize='23'
                fontWeight='bold'
                x='26'
                y='87'
            >
                {ticket.subject}
            </text>

            <TicketPoint
                label={labels.start}
                point={ticket.start}
                y={147}
            />

            <TicketPoint
                label={labels.end}
                point={ticket.end}
                y={237}
            />

            <path
                d='M26 316H394'
                stroke='#e7e5ef'
            />

            <text
                fill='#626579'
                fontSize='15'
                x='26'
                y='344'
            >
                {labels.people}
            </text>

            <text
                fontSize='20'
                fontWeight='bold'
                x='26'
                y='370'
            >
                {people}
            </text>

            <text
                fill='#626579'
                fontSize='15'
                textAnchor='end'
                x='394'
                y='344'
            >
                Стоимость за всех
            </text>

            <text
                fontSize='20'
                fontWeight='bold'
                textAnchor='end'
                x='394'
                y='370'
            >
                {ticket.cost === undefined
                    ? 'Включено'
                    : formatPrice(ticket.cost)}
            </text>

            <path
                d='M0 396H420'
                stroke='#c4b8e3'
                strokeDasharray='5 5'
                strokeWidth='2'
            />

            <text
                fill='#6c27e5'
                fontSize='15'
                fontWeight='bold'
                x='26'
                y='426'
            >
                {`№ ${number}`}
            </text>

            <text
                fill='#626579'
                fontSize='14'
                x='26'
                y='451'
            >
                Заказ не оплачен
            </text>
        </svg>
    );
};
