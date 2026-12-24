import { type FC } from 'react';

import ChevronRight from '../../../../common/assets/icons/chevronRight.svg';
import { formatDateTime } from '../../../../common/utils/formatTravel';
import { DOCUMENT_ICONS } from '../../constants';
import styles from '../../index.module.scss';
import { type IDocumentCardProps } from '../../types';

export const DocumentCard: FC<IDocumentCardProps> = ({
    ticket,
    onOpen,
}) => {
    const Icon = DOCUMENT_ICONS[ticket.kind];

    return (
        <button
            aria-haspopup='dialog'
            className={styles.card}
            onClick={onOpen}
            type='button'
        >
            <span
                className={styles.documentIcon}
                data-kind={ticket.kind}
            >
                <Icon aria-hidden='true' />
            </span>

            <span>
                <strong>{ticket.title}</strong>

                {ticket.subject}

                <time dateTime={ticket.start.time}>{formatDateTime(ticket.start.time)}</time>
            </span>

            <ChevronRight aria-hidden='true' />
        </button>
    );
};
