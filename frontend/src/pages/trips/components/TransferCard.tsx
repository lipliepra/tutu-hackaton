import { type FC } from 'react';
import { Link } from 'react-router';

import Bus from '../../../common/assets/icons/bus.svg';
import ChevronRight from '../../../common/assets/icons/chevronRight.svg';
import { Typography } from '../../../common/components/Typography';
import {
    INLINE_TEXT_PROPS,
    PARAGRAPH_TEXT_PROPS,
} from '../../../common/constants/typography';
import { ROUTING_URLS } from '../../../common/constants/urls';
import {
    TextPatterns,
    TextTags,
} from '../../../common/enums/common';
import { usePrefetchRoute } from '../../../common/hooks/usePrefetchRoute';
import {
    formatDateTime,
    formatDecisionDeadline,
    formatPassengerCount,
    formatPrice,
} from '../../../common/utils/formatTravel';
import styles from '../index.module.scss';
import { TRANSFER_STATUS } from '../constants';
import { type ITransferCardProps } from '../types';

export const TransferCard: FC<ITransferCardProps> = ({ request }) => {
    const {
        event,
        city,
        people,
        status,
        price,
        decisionBy,
    } = request;

    const prefetchHandlers = usePrefetchRoute(ROUTING_URLS.URL_EVENT);

    return (
        <Link
            {...prefetchHandlers}
            className={styles.transfer}
            to={`${ROUTING_URLS.URL_EVENTS}/${event.id}`}
            state={{ transferRequest: {
                city,
                people,
            } }}
        >
            <span className={styles.icon}>
                <Bus aria-hidden='true' />
            </span>

            <div className={styles.details}>
                <Typography
                    pattern={TextPatterns.Inherit}
                    tagName={TextTags.Heading3}
                >
                    {event.title}
                </Typography>

                <Typography {...PARAGRAPH_TEXT_PROPS}>
                    {`${formatDateTime(`${event.date}T${event.time}`)} · ${event.venue}`}
                </Typography>

                <Typography
                    pattern={TextPatterns.Inherit}
                    tagName={TextTags.Strong}
                >
                    {`${city} ↔ ${event.city} · ${formatPassengerCount(people)}`}
                </Typography>
            </div>

            <div
                aria-live='polite'
                className={styles.status}
                data-status={status}
            >
                <Typography {...INLINE_TEXT_PROPS}>{TRANSFER_STATUS[status]}</Typography>

                {status === 'collecting' && (
                    <Typography {...PARAGRAPH_TEXT_PROPS}>
                        {formatDecisionDeadline(decisionBy)}
                    </Typography>
                )}

                {price !== null && (
                    <Typography {...PARAGRAPH_TEXT_PROPS}>
                        {`${formatPrice(price)} с человека туда и обратно`}
                    </Typography>
                )}
            </div>

            <Typography
                {...INLINE_TEXT_PROPS}
                className={styles.action}
            >
                Открыть заявку
                <ChevronRight aria-hidden='true' />
            </Typography>
        </Link>
    );
};
