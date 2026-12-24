import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { PageLoader } from '../../../common/components/PageLoader';
import { Typography } from '../../../common/components/Typography';
import { INLINE_TEXT_PROPS } from '../../../common/constants/typography';
import { RuntimeStatuses } from '../../../common/enums/statuses';
import { useActions } from '../../../common/hooks/useActions';
import { useParamsSelector } from '../../../common/hooks/useParamSelector';
import styles from '../index.module.scss';
import { BookedTrips } from './BookedTrips';
import { TransferRequests } from './TransferRequests';
import { TripsHeading } from './TripsHeading';
import { tripsPageActions } from '../redux/actions';
import {
    isTripsLoadingSelector,
    tripsStatusSelector,
} from '../redux/store/selectors';

export const TripsContent: FC = () => {
    const isLoading = useSelector(isTripsLoadingSelector);
    const isError = useParamsSelector(tripsStatusSelector, RuntimeStatuses.Error);

    const { getTrips } = useActions(tripsPageActions);

    if (isLoading) return <PageLoader />;

    if (isError) {
        return (
            <main className={styles.page}>
                <div role='alert'>
                    <Typography {...INLINE_TEXT_PROPS}>Не удалось загрузить поездки.</Typography>
                </div>

                <button
                    onClick={getTrips}
                    type='button'
                >
                    Повторить
                </button>
            </main>
        );
    }

    return (
        <main className={styles.page}>
            <TripsHeading />

            <TransferRequests />

            <BookedTrips />
        </main>
    );
};
