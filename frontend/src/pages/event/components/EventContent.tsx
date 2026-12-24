import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { PageLoader } from '../../../common/components/PageLoader';
import { Typography } from '../../../common/components/Typography';
import { INLINE_TEXT_PROPS } from '../../../common/constants/typography';
import { useActions } from '../../../common/hooks/useActions';
import { NothingFoundPage } from '../../../common/pages/NothingFoundPage';
import styles from '../index.module.scss';
import { ConfirmedTrip } from './ConfirmedTrip';
import { EventPlanner } from './EventPlanner';
import { eventPageActions } from '../redux/actions';
import {
    bookingIdSelector,
    eventDataSelector,
    eventErrorSelector,
} from '../redux/store/selectors';

export const EventContent: FC = () => {
    const data = useSelector(eventDataSelector);
    const error = useSelector(eventErrorSelector);
    const bookingId = useSelector(bookingIdSelector);

    const { getEvent } = useActions(eventPageActions);

    if (error?.status === 404) return <NothingFoundPage />;

    if (!data && error) {
        return (
            <main className={styles.page}>
                <p role='alert'>
                    <Typography {...INLINE_TEXT_PROPS}>Не удалось загрузить мероприятие.</Typography>
                </p>

                <button
                    onClick={getEvent}
                    type='button'
                >
                    Повторить
                </button>
            </main>
        );
    }

    if (!data) return <PageLoader />;

    if (bookingId !== null) return <ConfirmedTrip />;

    return <EventPlanner />;
};
