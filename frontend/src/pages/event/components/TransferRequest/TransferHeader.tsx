import { type FC } from 'react';
import { useSelector } from 'react-redux';

import Bus from '../../../../common/assets/icons/bus.svg';
import { Typography } from '../../../../common/components/Typography';
import {
    HEADING_2_PROPS,
    INLINE_TEXT_PROPS,
    PARAGRAPH_TEXT_PROPS,
} from '../../../../common/constants/typography';
import { formatPrice } from '../../../../common/utils/formatTravel';
import styles from '../../index.module.scss';
import {
    canOpenRequestSelector,
    groupTransferSelector,
    transferTotalSelector,
    urgentTransferSelector,
} from '../../redux/store/selectors';
import { type ITransferHeaderProps } from '../../types';
import { getTransferTitle } from '../../utils/getTransferTitle';
import { getTransferToggleLabel } from '../../utils/getTransferToggleLabel';
import { TransferPickup } from './TransferPickup';

export const TransferHeader: FC<ITransferHeaderProps> = ({
    expanded,
    onToggle,
}) => {
    const route = useSelector(groupTransferSelector);
    const total = useSelector(transferTotalSelector);
    const urgent = useSelector(urgentTransferSelector);

    const canJoin = useSelector(canOpenRequestSelector);

    if (!route) return null;

    const collecting = route.status === 'collecting';
    const title = getTransferTitle(route.status, urgent);

    return (
        <div className={styles.header}>
            <span className={styles.transferIcon}><Bus aria-hidden='true' /></span>

            <div>
                <Typography
                    {...HEADING_2_PROPS}
                    id='transfer-title'
                >
                    {title}
                </Typography>

                {collecting && <TransferPickup expanded={expanded} />}

                {route.status === 'declined' && (
                    <Typography {...PARAGRAPH_TEXT_PROPS}>
                        Посмотрите другие варианты поездки. Заявка не стала бронированием.
                    </Typography>
                )}

                {route.price != null && (
                    <Typography {...PARAGRAPH_TEXT_PROPS}>
                        {`${formatPrice(route.price)} с человека туда и обратно. Выберите рейс отдельно для оформления.`}
                    </Typography>
                )}
            </div>

            <strong
                aria-live='polite'
                className={styles.transferTotal}
            >
                <Typography {...INLINE_TEXT_PROPS}>{`${total} из ${route.minPassengers} пассажиров`}</Typography>
            </strong>

            {(collecting || route.myRequest) && (
                <button
                    aria-controls='transfer-details'
                    aria-expanded={expanded}
                    className={styles.toggle}
                    disabled={!canJoin}
                    onClick={onToggle}
                    type='button'
                >
                    {getTransferToggleLabel(route, expanded)}
                </button>
            )}
        </div>
    );
};
