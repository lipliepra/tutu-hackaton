import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import { PARAGRAPH_TEXT_PROPS } from '../../../../common/constants/typography';
import styles from '../../index.module.scss';
import {
    tripBudgetSelector,
    tripSelector,
} from '../../redux/store/selectors';
import { getBudgetMessage } from '../../utils/getBudgetMessage';

export const BudgetStatus: FC = () => {
    const budget = useSelector(tripBudgetSelector);
    const trip = useSelector(tripSelector);

    if (!budget || !trip) return null;

    return (
        <Typography
            {...PARAGRAPH_TEXT_PROPS}
            className={Number(budget) < trip.totalPrice
                ? styles.excess
                : styles.saving}
        >
            {getBudgetMessage(Number(budget), trip.totalPrice)}
        </Typography>
    );
};
