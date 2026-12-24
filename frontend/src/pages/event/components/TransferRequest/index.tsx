import {
    type FC,
    useEffect,
    useRef,
    useState,
} from 'react';
import { useSelector } from 'react-redux';

import styles from '../../index.module.scss';
import {
    groupTransferSelector,
    isTransferAvailableSelector,
    isTransferVisibleSelector,
    openTransferSelector,
    transferStopSelector,
} from '../../redux/store/selectors';
import { RequestDetails } from './RequestDetails';
import { Schedule } from './Schedule';
import { TransferActions } from './TransferActions';
import { TransferHeader } from './TransferHeader';
import { TransferRoute } from './TransferRoute';

export const TransferRequest: FC = () => {
    const route = useSelector(groupTransferSelector);
    const openRequest = useSelector(openTransferSelector);
    const selected = useSelector(transferStopSelector);
    const showDetails = useSelector(isTransferVisibleSelector);
    const available = useSelector(isTransferAvailableSelector);

    const [expanded, setExpanded] = useState(openRequest);

    const card = useRef<HTMLElement>(null);

    useEffect(() => {
        if (openRequest) card.current?.scrollIntoView?.({ block: 'start' });
    }, [openRequest]);

    if (!available || !route || !selected) return null;

    const visible = showDetails || expanded;

    return (
        <section
            aria-labelledby='transfer-title'
            className={styles.transfer}
            data-expanded={expanded}
            ref={card}
        >
            <TransferHeader
                expanded={expanded}
                onToggle={() => { setExpanded((current) => !current); }}
                visible={visible}
            />

            <Schedule visible={visible} />

            <div
                hidden={!expanded}
                id='transfer-details'
            >
                <RequestDetails />
            </div>

            {visible && route.status !== 'declined' && <TransferActions />}

            {visible && <TransferRoute expanded={expanded} />}
        </section>
    );
};
