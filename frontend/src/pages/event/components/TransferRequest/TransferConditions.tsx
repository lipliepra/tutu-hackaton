import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import { INLINE_TEXT_PROPS } from '../../../../common/constants/typography';
import {
    formatDateTime,
    formatPrice,
} from '../../../../common/utils/formatTravel';
import styles from '../../index.module.scss';
import { groupTransferSelector } from '../../redux/store/selectors';

export const TransferConditions: FC = () => {
    const route = useSelector(groupTransferSelector);

    if (route?.status !== 'collecting') return null;

    return (
        <div className={styles.conditions}>
            <Typography {...INLINE_TEXT_PROPS}>
                {`Для рейса нужно не менее ${route.minPassengers} пассажиров`}
            </Typography>

            <Typography {...INLINE_TEXT_PROPS}>
                {`Около ${formatPrice(route.estimatedPrice)} за человека туда и обратно`}
            </Typography>

            <Typography {...INLINE_TEXT_PROPS}>
                {`Решение перевозчика до ${formatDateTime(route.decisionBy)}`}
            </Typography>
        </div>
    );
};
