import { type FC } from 'react';

import { Typography } from '../../../../common/components/Typography';
import {
    INLINE_TEXT_PROPS,
    STRONG_TEXT_PROPS,
} from '../../../../common/constants/typography';
import {
    DEFAULT_ENTRY_MINUTES,
    DEFAULT_EXIT_MINUTES,
} from '../../constants';
import { type IVenueProps } from '../../types';

export const Venue: FC<IVenueProps> = ({
    trip,
    route,
}) => {
    const {
        options,
        atVenue,
        transfer,
        timing,
        stay,
        boarding,
        mode,
        entry = DEFAULT_ENTRY_MINUTES,
    } = route;

    const direct = options.service === 'transfer';
    const movement = mode === 'Самолёт'
        ? 'трансфер'
        : 'пешком';

    return (
        <li>
            <Typography {...STRONG_TEXT_PROPS}>{trip.venue}</Typography>

            <Typography {...INLINE_TEXT_PROPS}>
                {direct
                    ? `Прямо к площадке в ${atVenue.slice(11)}`
                    : `До площадки · ${movement} ${transfer} мин. На месте в ${atVenue.slice(11)}, на вход ${entry} мин`}
            </Typography>

            <Typography {...INLINE_TEXT_PROPS}>
                {`${trip.time} — ${trip.endTime} · ${trip.title}`}
            </Typography>

            <Typography {...INLINE_TEXT_PROPS}>
                {`Выход с площадки · ${timing?.exit ?? DEFAULT_EXIT_MINUTES} мин`}
            </Typography>

            {Boolean(timing?.delay) && (
                <Typography {...INLINE_TEXT_PROPS}>
                    {`Задержка · ${timing?.delay} мин`}
                </Typography>
            )}

            {!stay && (
                <Typography {...INLINE_TEXT_PROPS}>
                    {`До места отправления · ${movement} ${transfer} мин, на посадку · ${boarding} мин`}
                </Typography>
            )}
        </li>
    );
};
