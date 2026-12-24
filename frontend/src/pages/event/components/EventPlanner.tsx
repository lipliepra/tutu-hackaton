import {
    type FC,
    useEffect,
    useRef,
} from 'react';
import { useSelector } from 'react-redux';

import { PageLoader } from '../../../common/components/PageLoader';
import styles from '../index.module.scss';
import { EventIntro } from './EventIntro';
import { MobileTotal } from './MobileTotal';
import { PlanForm } from './PlanForm';
import { PlanResult } from './PlanResult';
import {
    isEditingSelector,
    isEventLoadingSelector,
    isSavingSelector,
} from '../redux/store/selectors';

export const EventPlanner: FC = () => {
    const editing = useSelector(isEditingSelector);
    const pending = useSelector(isEventLoadingSelector);
    const saving = useSelector(isSavingSelector);

    const focusResult = useRef(false);

    useEffect(() => {
        if (pending || !focusResult.current) return;

        focusResult.current = false;
        const target = document.getElementById(editing
            ? 'plan-error'
            : 'booking-title');

        if (target) target.tabIndex = -1;

        target?.focus({ preventScroll: true });
        target?.scrollIntoView?.({ block: 'start' });
    }, [
        pending,
        editing,
    ]);

    const onCalculate = () => { focusResult.current = true; };

    return (
        <main className={styles.page}>
            <div className={editing
                ? styles.hero
                : styles.compact}
            >
                <EventIntro />

                {editing && <PlanForm onCalculate={onCalculate} />}
            </div>

            <div
                aria-busy={pending}
                inert={saving}
            >
                <PlanResult />
            </div>

            <MobileTotal />

            {pending && (
                <div className={styles.planLoader}>
                    <PageLoader />
                </div>
            )}
        </main>
    );
};
