import {
    type FC,
    useEffect,
    useRef,
} from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import { PARAGRAPH_TEXT_PROPS } from '../../../../common/constants/typography';
import { useActions } from '../../../../common/hooks/useActions';
import styles from '../../index.module.scss';
import { plannerActions } from '../../redux/actions';
import {
    groupTransferSelector,
    isTransferAvailableSelector,
    panelSelector,
    transferRestrictionSelector,
} from '../../redux/store/selectors';
import { getTransferTimingLabel } from '../../utils/getTransferTimingLabel';
import { RequestDetails } from './RequestDetails';
import { Schedule } from './Schedule';
import { TransferActions } from './TransferActions';
import { TransferHeader } from './TransferHeader';
import { TransferRoute } from './TransferRoute';

export const TransferRequest: FC = () => {
    const route = useSelector(groupTransferSelector);
    const { setPanel } = useActions(plannerActions);
    const restriction = useSelector(transferRestrictionSelector);
    const available = useSelector(isTransferAvailableSelector);
    const expanded = useSelector(panelSelector) === 'request';
    const card = useRef<HTMLElement>(null);

    useEffect(() => {
        if (!expanded || !available) return;

        const target = card.current?.querySelector<HTMLElement>('select, [role="status"]') ?? card.current;

        target?.scrollIntoView?.({ block: 'center' });
        target?.focus({ preventScroll: true });
    }, [
        expanded,
        available,
    ]);

    if (!available || !route) return null;

    const toggleDetails = () => {
        setPanel(expanded
            ? null
            : 'request');
    };

    return (
        <section
            aria-labelledby='transfer-title'
            className={styles.transfer}
            ref={card}
            tabIndex={-1}
        >
            <TransferHeader
                expanded={expanded}
                onToggle={toggleDetails}
            />

            <Schedule />

            {restriction && <Typography {...PARAGRAPH_TEXT_PROPS}>{restriction}</Typography>}

            <div
                hidden={!expanded}
                id='transfer-details'
            >
                {expanded && <RequestDetails />}
            </div>

            {route.status !== 'declined' && (
                <details className={styles.calculation}>
                    <summary>Маршрут и участники</summary>

                    {route.timing && (
                        <Typography {...PARAGRAPH_TEXT_PROPS}>{getTransferTimingLabel(route.timing)}</Typography>
                    )}

                    <TransferRoute />
                </details>
            )}

            {route.status === 'collecting' && <TransferActions />}
        </section>
    );
};
