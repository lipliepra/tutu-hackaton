import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../common/components/Typography';
import { HEADING_2_PROPS } from '../../../common/constants/typography';
import { useActions } from '../../../common/hooks/useActions';
import { EventSearch } from '../../../modules/dashboard';
import styles from '../index.module.scss';
import { PlanError } from './PlanError';
import { plannerActions } from '../redux/actions';
import {
    isEventBusySelector,
    planFormTripSelector,
} from '../redux/store/selectors';

export const PlanForm: FC = () => {
    const trip = useSelector(planFormTripSelector);
    const busy = useSelector(isEventBusySelector);
    const { planTrip } = useActions(plannerActions);

    if (!trip) return null;

    return (
        <section
            className={styles.form}
            inert={busy}
        >
            <Typography {...HEADING_2_PROPS}>Параметры поездки</Typography>

            <EventSearch
                onSearch={planTrip}
                trip={trip}
            />

            <PlanError />
        </section>
    );
};
