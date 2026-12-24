import {
    type FC,
    useEffect,
    useState,
} from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import { INLINE_TEXT_PROPS } from '../../../../common/constants/typography';
import {
    formatDecisionDeadline,
    formatPrice,
} from '../../../../common/utils/formatTravel';
import styles from '../../index.module.scss';
import {
    groupTransferSelector,
    transferTotalSelector,
} from '../../redux/store/selectors';
import { getTransferProgress } from '../../utils/getTransferProgress';

export const TransferConditions: FC = () => {
    const route = useSelector(groupTransferSelector);
    const total = useSelector(transferTotalSelector);
    const [now, setNow] = useState(Date.now);

    useEffect(() => {
        const timer = window.setInterval(() => { setNow(Date.now()); }, 30000);

        return () => { window.clearInterval(timer); };
    }, []);

    if (route?.status !== 'collecting') return null;

    return (
        <div className={styles.conditions}>
            <Typography {...INLINE_TEXT_PROPS}>{getTransferProgress(route, total, now)}</Typography>

            <Typography {...INLINE_TEXT_PROPS}>
                {!Number.isFinite(route.estimatedPrice)
                    ? 'Цена уточняется'
                    : `≈ ${formatPrice(route.estimatedPrice)} за человека туда и обратно`}
            </Typography>

            <Typography {...INLINE_TEXT_PROPS}>{formatDecisionDeadline(route.decisionBy)}</Typography>
        </div>
    );
};
