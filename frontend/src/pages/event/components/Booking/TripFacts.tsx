import {
    type FC,
    Fragment,
} from 'react';

import { Typography } from '../../../../common/components/Typography';
import {
    BOLD_TEXT_PROPS,
    INLINE_TEXT_PROPS,
    PARAGRAPH_TEXT_PROPS,
} from '../../../../common/constants/typography';
import {
    formatDateTime,
    formatNightCount,
} from '../../../../common/utils/formatTravel';
import styles from '../../index.module.scss';
import { type ITripFactsProps } from '../../types';

export const TripFacts: FC<ITripFactsProps> = ({
    route,
    trip,
}) => {
    const {
        atVenue,
        startAt,
        homeAt,
        inbound,
        mode,
        eveningMargin,
        stay,
        options,
    } = route;

    const terminal = route.originTerminal.startsWith(`${trip.origin}, `)
        ? route.originTerminal.slice(trip.origin.length + 2)
        : route.originTerminal;

    const direct = options.service === 'transfer';

    return (
        <Fragment>
            <div className={styles.facts}>
                <div>
                    <Typography {...BOLD_TEXT_PROPS}>Туда</Typography>

                    <Typography {...INLINE_TEXT_PROPS}>
                        {`${trip.origin}, ${startAt.slice(11)} → у площадки в ${atVenue.slice(11)}`}
                    </Typography>
                </div>

                <div>
                    <Typography {...BOLD_TEXT_PROPS}>Событие</Typography>

                    <Typography {...INLINE_TEXT_PROPS}>
                        {trip.endTime
                            ? `${trip.time} — ${trip.endTime}`
                            : trip.time}
                    </Typography>
                </div>

                <div>
                    <Typography {...BOLD_TEXT_PROPS}>
                        {`Обратно · ${mode.toLowerCase()} в ${inbound.departure.slice(11)}`}
                    </Typography>

                    <Typography {...INLINE_TEXT_PROPS}>
                        {`${trip.origin}, ${formatDateTime(homeAt)} · ${terminal}`}
                    </Typography>
                </div>
            </div>

            <Typography
                {...PARAGRAPH_TEXT_PROPS}
                className={styles.verdict}
            >
                {stay
                    ? `Отель «${stay.name}» · ${formatNightCount(options.nights)}`
                    : `${direct
                        ? 'От площадки'
                        : route.terminal} · ${eveningMargin} мин запаса до отправления`}
            </Typography>
        </Fragment>
    );
};
