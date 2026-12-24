import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import {
    HEADING_3_PROPS,
    PARAGRAPH_TEXT_PROPS,
    STRONG_TEXT_PROPS,
} from '../../../../common/constants/typography';
import { formatPrice } from '../../../../common/utils/formatTravel';
import styles from '../../index.module.scss';
import {
    groupTransferSelector,
    isTransferAvailableSelector,
    transferArrivalSelector,
    transferPeopleSelector,
    transferPriceSelector,
    transferRestrictionSelector,
    tripFieldsSelector,
} from '../../redux/store/selectors';
import { getBudgetMessage } from '../../utils/getBudgetMessage';

export const TransferSummary: FC = () => {
    const route = useSelector(groupTransferSelector);
    const available = useSelector(isTransferAvailableSelector);
    const restriction = useSelector(transferRestrictionSelector);
    const arrival = useSelector(transferArrivalSelector);
    const price = useSelector(transferPriceSelector);
    const people = useSelector(transferPeopleSelector);
    const fields = useSelector(tripFieldsSelector);

    if (!available || restriction || route?.status !== 'collecting') return null;

    return (
        <section className={styles.pendingSummary}>
            <div className={styles.headline}>
                <Typography {...HEADING_3_PROPS}>Трансфер · Рейс не подтверждён</Typography>

                <Typography {...STRONG_TEXT_PROPS}>
                    {price === null
                        ? 'Цена уточняется'
                        : `≈ ${formatPrice(price)} за ${people} чел.`}
                </Typography>
            </div>

            <Typography {...PARAGRAPH_TEXT_PROPS}>
                {arrival}
            </Typography>

            {price !== null && fields.budget && (
                <Typography {...PARAGRAPH_TEXT_PROPS}>
                    {getBudgetMessage(Number(fields.budget), price)}
                </Typography>
            )}
        </section>
    );
};
