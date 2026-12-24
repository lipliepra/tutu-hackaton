import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { useActions } from '../../../../common/hooks/useActions';
import { formatPrice } from '../../../../common/utils/formatTravel';
import styles from '../../index.module.scss';
import { bookingActions } from '../../redux/actions';
import {
    bookingTripSelector,
    isEventBusySelector,
    isTransferSelectionRequiredSelector,
    needsConsentSelector,
    panelSelector,
} from '../../redux/store/selectors';

export const CheckoutButton: FC = () => {
    const trip = useSelector(bookingTripSelector);
    const needsConsent = useSelector(needsConsentSelector);
    const busy = useSelector(isEventBusySelector);
    const required = useSelector(isTransferSelectionRequiredSelector);
    const panel = useSelector(panelSelector);
    const { openContacts } = useActions(bookingActions);

    if (!trip || panel || required) return null;

    return (
        <button
            className={styles.primary}
            disabled={busy}
            id='checkout'
            onClick={openContacts}
            type='button'
        >
            {needsConsent
                ? `Продолжить за ${formatPrice(trip.totalPrice)}`
                : 'К оформлению'}
        </button>
    );
};
