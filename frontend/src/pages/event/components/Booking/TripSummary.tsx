import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import {
    HEADING_3_PROPS,
    STRONG_TEXT_PROPS,
} from '../../../../common/constants/typography';
import { formatPrice } from '../../../../common/utils/formatTravel';
import styles from '../../index.module.scss';
import {
    showMissedConnectionSelector,
    tripSelector,
} from '../../redux/store/selectors';
import { getSummaryTitle } from '../../utils/getSummaryTitle';
import { ReturnCalculation } from './ReturnCalculation';
import { TripSummaryContent } from './TripSummaryContent';

export const TripSummary: FC = () => {
    const trip = useSelector(tripSelector);
    const missed = useSelector(showMissedConnectionSelector);

    if (!trip?.route) return null;

    const { route } = trip;

    const {
        options,
        timing,
        mode,
    } = route;

    const flight = mode === 'Самолёт';
    const title = getSummaryTitle(missed, flight, options.nights);

    return (
        <section
            aria-label='Кратко о поездке'
            aria-live='polite'
            className={styles.summary}
            data-missed={missed}
        >
            <div className={styles.headline}>
                <Typography {...HEADING_3_PROPS}>{title}</Typography>

                {!missed && (
                    <Typography {...STRONG_TEXT_PROPS}>
                        {trip.people === 1
                            ? `${formatPrice(trip.totalPrice)} за одного человека`
                            : `${formatPrice(trip.totalPrice)} за ${trip.people} чел. · ${formatPrice(trip.totalPrice / trip.people)} на человека`}
                    </Typography>
                )}
            </div>

            <TripSummaryContent />

            {timing && !options.nights && (
                <ReturnCalculation
                    direct={options.service === 'transfer'}
                    flight={flight}
                    timing={timing}
                />
            )}
        </section>
    );
};
