import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import {
    BOLD_TEXT_PROPS,
    INLINE_TEXT_PROPS,
} from '../../../../common/constants/typography';
import { formatDateTime } from '../../../../common/utils/formatTravel';
import styles from '../../index.module.scss';
import {
    eventSelector,
    groupTransferSelector,
    transferStopSelector,
} from '../../redux/store/selectors';

export const TransferTimes: FC = () => {
    const event = useSelector(eventSelector);
    const route = useSelector(groupTransferSelector);
    const selected = useSelector(transferStopSelector);

    if (!event || !route || !selected) return null;

    return (
        <div className={styles.schedule}>
            <div>
                <Typography {...BOLD_TEXT_PROPS}>{`Туда · ${selected.city}`}</Typography>

                <Typography {...INLINE_TEXT_PROPS}>{formatDateTime(selected.pickupAt)}</Typography>
            </div>

            <div>
                <Typography {...BOLD_TEXT_PROPS}>
                    {route.status === 'collecting'
                        ? 'Обратно · планируемый выезд'
                        : 'Выезд'}
                </Typography>

                <Typography {...INLINE_TEXT_PROPS}>
                    {`${event.venue} · ${formatDateTime(route.fromVenue)}`}
                </Typography>
            </div>

            <div>
                <Typography {...BOLD_TEXT_PROPS}>Прибытие в город</Typography>

                <Typography {...INLINE_TEXT_PROPS}>
                    {`${selected.city} · ${formatDateTime(selected.homeAt)}`}
                </Typography>
            </div>
        </div>
    );
};
