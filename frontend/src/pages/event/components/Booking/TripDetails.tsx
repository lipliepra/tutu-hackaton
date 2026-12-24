import {
    type FC,
    Fragment,
} from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import { PARAGRAPH_TEXT_PROPS } from '../../../../common/constants/typography';
import styles from '../../index.module.scss';
import {
    selectionSelector,
    tripSelector,
} from '../../redux/store/selectors';
import { TransferRequest } from '../TransferRequest';
import { PriceBreakdown } from './PriceBreakdown';
import { TransferSummary } from './TransferSummary';
import { TripFormats } from './TripFormats';
import { TripRoute } from './TripRoute';
import { TripSummary } from './TripSummary';

export const TripDetails: FC = () => {
    const trip = useSelector(tripSelector);
    const selection = useSelector(selectionSelector);

    if (!trip) return null;

    return (
        <Fragment>
            <div
                aria-atomic='true'
                aria-live='polite'
                id='trip-total'
            >
                {selection === 'trip' && <TripSummary />}

                {selection === 'transfer' && <TransferSummary />}

                {selection === 'missing' && (
                    <Typography
                        {...PARAGRAPH_TEXT_PROPS}
                        className={styles.warning}
                    >
                        Выбранный вариант больше недоступен. Проверьте расписание и выберите поездку заново.
                    </Typography>
                )}
            </div>

            <TripFormats />

            {selection === 'transfer' && <TransferRequest />}

            {selection === 'trip' && (
                <div className={styles.grid}>
                    <TripRoute />

                    <div className={styles.costColumn}>
                        <PriceBreakdown />
                    </div>
                </div>
            )}
        </Fragment>
    );
};
