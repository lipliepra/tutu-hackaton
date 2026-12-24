import { type FC } from 'react';

import { Typography } from '../../../../common/components/Typography';
import {
    INLINE_TEXT_PROPS,
    STRONG_TEXT_PROPS,
} from '../../../../common/constants/typography';
import {
    formatDateTime,
    formatDuration,
} from '../../../../common/utils/formatTravel';
import { FLIGHT_ORIGIN } from '../../constants';
import { type IRouteLegProps } from '../../types';
import { LegSelect } from './LegSelect';

export const RouteLeg: FC<IRouteLegProps> = ({
    leg,
    route,
    trip,
}) => {
    const {
        mode,
        originTerminal,
        terminal,
        boarding,
    } = route;

    const {
        departure,
        arrival,
    } = route[leg];

    const outbound = leg === 'outbound';
    const flight = mode === 'Самолёт';
    const origin = flight
        ? FLIGHT_ORIGIN
        : trip.origin;

    const title = outbound
        ? `${origin} → ${trip.city}`
        : `${trip.city} → ${origin}`;

    const start = outbound
        ? originTerminal
        : terminal;

    const end = outbound
        ? terminal
        : originTerminal;

    return (
        <li>
            <Typography {...STRONG_TEXT_PROPS}>{title}</Typography>

            <Typography {...INLINE_TEXT_PROPS}>
                {`${mode} · ${formatDuration(route.duration)} в пути`}
            </Typography>

            <Typography {...INLINE_TEXT_PROPS}>{`${formatDateTime(departure)} · ${start}`}</Typography>

            <Typography {...INLINE_TEXT_PROPS}>{`${formatDateTime(arrival)} · ${end}`}</Typography>

            {outbound && flight && (
                <Typography {...INLINE_TEXT_PROPS}>
                    {`На регистрацию и посадку заложено ${formatDuration(boarding)}`}
                </Typography>
            )}

            <LegSelect
                leg={leg}
                route={route}
            />
        </li>
    );
};
