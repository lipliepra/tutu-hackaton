import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { PageLoader } from '../../../common/components/PageLoader';
import styles from '../index.module.scss';
import { Booking } from './Booking';
import { EventIntro } from './EventIntro';
import { PlanForm } from './PlanForm';
import { TransferRequest } from './TransferRequest';
import {
    eventDataSelector,
    isEditingSelector,
    isEventBusySelector,
    isEventLoadingSelector,
} from '../redux/store/selectors';

export const EventPlanner: FC = () => {
    const editing = useSelector(isEditingSelector);
    const pending = useSelector(isEventLoadingSelector);
    const busy = useSelector(isEventBusySelector);
    const data = useSelector(eventDataSelector);

    return (
        <main className={styles.page}>
            <div className={editing
                ? styles.hero
                : styles.compact}
            >
                <EventIntro />

                {editing && <PlanForm />}
            </div>

            <div
                aria-busy={pending}
                inert={busy}
            >
                {editing
                    ? data?.issue && <TransferRequest />
                    : <Booking />}
            </div>

            {pending && (
                <div className={styles.planLoader}>
                    <PageLoader />
                </div>
            )}
        </main>
    );
};
