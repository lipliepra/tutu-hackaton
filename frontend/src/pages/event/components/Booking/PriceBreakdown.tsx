import {
    type FC,
    Fragment,
} from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import {
    HEADING_3_PROPS,
    PARAGRAPH_TEXT_PROPS,
} from '../../../../common/constants/typography';
import { formatPrice } from '../../../../common/utils/formatTravel';
import styles from '../../index.module.scss';
import {
    tripBudgetSelector,
    tripSelector,
} from '../../redux/store/selectors';
import { getBudgetMessage } from '../../utils/getBudgetMessage';
import { getTicketCost } from '../../utils/getTicketCost';
import { DetailRow } from './DetailRow';
import { RouteCost } from './RouteCost';

export const PriceBreakdown: FC = () => {
    const trip = useSelector(tripSelector);
    const budget = useSelector(tripBudgetSelector);

    if (!trip) return null;

    const {
        route,
        people,
        totalPrice,
    } = trip;

    const ticket = getTicketCost(trip);

    return (
        <div className={styles.cost}>
            <Typography {...HEADING_3_PROPS}>{`Стоимость за ${people} чел.`}</Typography>

            <dl>
                <DetailRow
                    label={ticket.label}
                    value={ticket.amount}
                />

                {route && (
                    <RouteCost
                        accommodationPrice={trip.accommodationPrice}
                        people={people}
                        route={route}
                    />
                )}

                <DetailRow
                    className={styles.total}
                    label='Итого'
                    value={formatPrice(totalPrice)}
                />
            </dl>

            {people > 1 && (
                <Typography {...PARAGRAPH_TEXT_PROPS}>
                    {`${formatPrice(totalPrice / people)} на человека`}
                </Typography>
            )}

            {budget && (
                <Fragment>
                    <Typography {...PARAGRAPH_TEXT_PROPS}>
                        {`Бюджет на всех · ${formatPrice(Number(budget))}`}
                    </Typography>

                    <Typography
                        {...PARAGRAPH_TEXT_PROPS}
                        className={styles.saving}
                    >
                        {getBudgetMessage(Number(budget), totalPrice)}
                    </Typography>
                </Fragment>
            )}

            {route && (
                <Typography {...PARAGRAPH_TEXT_PROPS}>
                    Время возвращения указано до прибытия в город. Дорога от остановки до дома не учтена.
                </Typography>
            )}
        </div>
    );
};
