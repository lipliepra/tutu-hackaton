import { type FC } from 'react';

import { Typography } from '../../../../common/components/Typography';
import {
    HEADING_3_PROPS,
    PARAGRAPH_TEXT_PROPS,
} from '../../../../common/constants/typography';
import { formatDateTime } from '../../../../common/utils/formatTravel';
import styles from '../../index.module.scss';
import { type ILocalEventProps } from '../../types';

export const LocalEvent: FC<ILocalEventProps> = ({ trip }) => (
    <div className={styles.route}>
        <Typography {...HEADING_3_PROPS}>Событие в вашем городе</Typography>

        <Typography {...PARAGRAPH_TEXT_PROPS}>{`${trip.city} · ${trip.venue}`}</Typography>

        <Typography {...PARAGRAPH_TEXT_PROPS}>
            {`${formatDateTime(`${trip.date}T${trip.time}`)} — ${trip.endTime}`}
        </Typography>

        <Typography {...PARAGRAPH_TEXT_PROPS}>
            {trip.hasTicket
                ? 'Билет уже есть. Оформлять поездку не нужно.'
                : 'В расчёт входят только билеты на событие.'}
        </Typography>
    </div>
);
