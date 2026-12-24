import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import {
    HEADING_3_PROPS,
    PARAGRAPH_TEXT_PROPS,
    STRONG_TEXT_PROPS,
} from '../../../../common/constants/typography';
import { formatPrice } from '../../../../common/utils/formatTravel';
import styles from '../../index.module.scss';
import { tripSelector } from '../../redux/store/selectors';
import { getSummaryTitle } from '../../utils/getSummaryTitle';
import { BudgetStatus } from './BudgetStatus';
import { ReturnCalculation } from './ReturnCalculation';
import { TripSummaryContent } from './TripSummaryContent';

const getLocalSummary = (hasTicket: boolean | undefined, price: number, people: number) => hasTicket
    ? 'Билеты уже есть, поездка не требуется'
    : `${formatPrice(price)} за ${people} чел.`;

export const TripSummary: FC = () => {
    const trip = useSelector(tripSelector);

    if (!trip) return null;
    if (!trip.route) {
        return (
            <section className={styles.summary}>
                <Typography {...HEADING_3_PROPS}>Событие в вашем городе</Typography>

                <Typography {...PARAGRAPH_TEXT_PROPS}>
                    {getLocalSummary(trip.hasTicket, trip.totalPrice, trip.people)}
                </Typography>

                <BudgetStatus />
            </section>
        );
    }

    const { route } = trip;

    const {
        options,
        timing,
        mode,
    } = route;

    const flight = mode === 'Самолёт';
    const title = getSummaryTitle(route, trip.date);

    return (
        <section
            aria-label='Кратко о поездке'
            className={styles.summary}
        >
            <div className={styles.headline}>
                <Typography {...HEADING_3_PROPS}>{title}</Typography>

                <Typography {...STRONG_TEXT_PROPS}>
                    {trip.people === 1
                        ? `${formatPrice(trip.totalPrice)} за одного человека`
                        : `${formatPrice(trip.totalPrice)} за ${trip.people} чел. · ${formatPrice(trip.totalPrice / trip.people)} на человека`}
                </Typography>
            </div>

            <BudgetStatus />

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
