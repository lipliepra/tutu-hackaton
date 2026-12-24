import {
    type FC,
    useEffect,
    useState,
} from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../common/components/Typography';
import { INLINE_TEXT_PROPS } from '../../../common/constants/typography';
import { useActions } from '../../../common/hooks/useActions';
import { formatPrice } from '../../../common/utils/formatTravel';
import styles from '../index.module.scss';
import {
    bookingActions,
    plannerActions,
} from '../redux/actions';
import {
    bookingTripSelector,
    canJoinSelector,
    hideMobileTotalSelector,
    isEditingSelector,
    needsConsentSelector,
    showEditActionSelector,
    transferPriceSelector,
} from '../redux/store/selectors';

const useHideTotal = (editing: boolean) => {
    const [visible, setVisible] = useState(false);
    const [keyboard, setKeyboard] = useState(false);

    useEffect(() => {
        const total = document.getElementById('trip-total');
        const viewport = window.visualViewport;
        const onResize = () => { setKeyboard(Boolean(viewport && viewport.height < window.innerHeight * 0.8)); };
        if (!window.IntersectionObserver) return;

        const observer = new IntersectionObserver(([entry]) => { setVisible(entry.isIntersecting); });

        if (total) observer.observe(total);
        else setVisible(false);

        viewport?.addEventListener('resize', onResize);
        onResize();

        return () => {
            observer.disconnect();
            viewport?.removeEventListener('resize', onResize);
        };
    }, [editing]);

    return visible || keyboard;
};

export const MobileTotal: FC = () => {
    const editing = useSelector(isEditingSelector);
    const hidden = useHideTotal(editing);
    const hide = useSelector(hideMobileTotalSelector);
    const trip = useSelector(bookingTripSelector);
    const join = useSelector(canJoinSelector);
    const showEdit = useSelector(showEditActionSelector);
    const price = useSelector(transferPriceSelector);
    const consent = useSelector(needsConsentSelector);
    const { setPanel } = useActions(plannerActions);
    const { openContacts } = useActions(bookingActions);

    if (hide || hidden) return null;

    const change = () => {
        const target = document.querySelector<HTMLElement>('#plan-form select, #edit-trip, #trip-result');

        target?.focus({ preventScroll: true });
        target?.scrollIntoView?.({ block: 'center' });
    };

    if (join) {
        return (
            <div className={styles.bottomBar}>
                <Typography {...INLINE_TEXT_PROPS}>
                    {price === null
                        ? 'Цена уточняется'
                        : `≈ ${formatPrice(price)}`}
                </Typography>

                <button
                    onClick={() => { setPanel('request'); }}
                    type='button'
                >
                    К заявке
                </button>
            </div>
        );
    }

    if (showEdit) {
        return (
            <div className={styles.bottomBar}>
                <button
                    onClick={change}
                    type='button'
                >
                    Изменить условия
                </button>
            </div>
        );
    }

    if (!trip) return null;

    return (
        <div className={styles.bottomBar}>
            <Typography {...INLINE_TEXT_PROPS}>{`${formatPrice(trip.totalPrice)} за ${trip.people} чел.`}</Typography>

            <button
                onClick={openContacts}
                type='button'
            >
                {consent
                    ? `Продолжить за ${formatPrice(trip.totalPrice)}`
                    : 'К оформлению'}
            </button>
        </div>
    );
};
