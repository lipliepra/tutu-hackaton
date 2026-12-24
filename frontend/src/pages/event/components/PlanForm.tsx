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
import { type IPlanFormProps } from '../types';

export const PlanForm: FC<IPlanFormProps> = ({ onCalculate }) => {
    const trip = useSelector(planFormTripSelector);
    const busy = useSelector(isEventBusySelector);
    const { planTrip } = useActions(plannerActions);

    const handlePlan = () => {
        onCalculate();
        planTrip();
    };

    if (!trip) return null;

    return (
        <section
            className={styles.form}
            id='plan-form'
            inert={busy}
        >
            <Typography {...HEADING_2_PROPS}>Параметры поездки</Typography>

            <EventSearch
                onSearch={handlePlan}
                trip={trip}
            />

            <PlanError />
        </section>
    );
};
