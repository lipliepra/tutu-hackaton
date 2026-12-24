import { type FC } from 'react';

import { Typography } from '../../../../common/components/Typography';
import {
    HEADING_3_PROPS,
    INLINE_TEXT_PROPS,
    PARAGRAPH_TEXT_PROPS,
    STRONG_TEXT_PROPS,
} from '../../../../common/constants/typography';
import {
    formatDateTime,
    formatDuration,
} from '../../../../common/utils/formatTravel';
import { CONNECTION_WAIT } from '../../constants';
import styles from '../../index.module.scss';
import { type IItineraryProps } from '../../types';
import { Lodging } from './Lodging';
import { RouteLeg } from './RouteLeg';
import { Venue } from './Venue';

export const Itinerary: FC<IItineraryProps> = ({
    route,
    trip,
    choices,
}) => {
    const { connection } = route;

    return (
        <div className={styles.route}>
            <Typography {...HEADING_3_PROPS}>
                {choices
                    ? 'Маршрут и выбор рейсов'
                    : 'Маршрут поездки'}
            </Typography>

            <Typography {...PARAGRAPH_TEXT_PROPS}>
                Для каждого пункта маршрута указано местное время.
            </Typography>

            <ol>
                {connection > 0 && (
                    <li>
                        <Typography {...STRONG_TEXT_PROPS}>
                            {`${trip.origin} → аэропорт Кольцово`}
                        </Typography>

                        <Typography {...INLINE_TEXT_PROPS}>
                            {`Автобус от автовокзала · ${formatDateTime(route.startAt)} · ${formatDuration(connection)} в пути`}
                        </Typography>
                    </li>
                )}

                <RouteLeg
                    leg='outbound'
                    route={route}
                    trip={trip}
                />

                <Venue
                    route={route}
                    trip={trip}
                />

                <Lodging route={route} />

                <RouteLeg
                    leg='inbound'
                    route={route}
                    trip={trip}
                />

                {connection > 0 && (
                    <li>
                        <Typography {...STRONG_TEXT_PROPS}>
                            {`Аэропорт Кольцово → ${trip.origin}`}
                        </Typography>

                        <Typography {...INLINE_TEXT_PROPS}>
                            {`Пересадка ${CONNECTION_WAIT} мин · автобус ${formatDuration(connection)} в пути`}
                        </Typography>

                        <Typography {...INLINE_TEXT_PROPS}>
                            {`${formatDateTime(route.homeAt)} · автовокзал`}
                        </Typography>
                    </li>
                )}
            </ol>
        </div>
    );
};
