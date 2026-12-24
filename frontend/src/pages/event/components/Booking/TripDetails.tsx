import {
    type FC,
    Fragment,
} from 'react';
import { useSelector } from 'react-redux';

import styles from '../../index.module.scss';
import {
    isTransferAvailableSelector,
    showTransferFirstSelector,
    tripSelector,
} from '../../redux/store/selectors';
import { TransferRequest } from '../TransferRequest';
import { PriceBreakdown } from './PriceBreakdown';
import { TripFormats } from './TripFormats';
import { TripRoute } from './TripRoute';
import { TripSummary } from './TripSummary';

export const TripDetails: FC = () => {
    const trip = useSelector(tripSelector);
    const hasTransfer = useSelector(isTransferAvailableSelector);
    const urgent = useSelector(showTransferFirstSelector);

    if (!trip) return null;

    return (
        <Fragment>
            <TripSummary />

            {urgent && <TransferRequest />}

            <TripFormats />

            <div className={styles.grid}>
                <TripRoute />

                {!urgent && hasTransfer && (
                    <div className={styles.optional}>
                        <TransferRequest />
                    </div>
                )}

                <div className={styles.costColumn}>
                    <PriceBreakdown />
                </div>
            </div>
        </Fragment>
    );
};
