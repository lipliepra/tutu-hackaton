import {
    type FC,
    type SubmitEventHandler,
    useEffect,
    useRef,
} from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import {
    HEADING_2_PROPS,
    INLINE_TEXT_PROPS,
    PARAGRAPH_TEXT_PROPS,
} from '../../../../common/constants/typography';
import { RuntimeStatuses } from '../../../../common/enums/statuses';
import { useActions } from '../../../../common/hooks/useActions';
import { useParamsSelector } from '../../../../common/hooks/useParamSelector';
import { formatPrice } from '../../../../common/utils/formatTravel';
import { getTripContents } from '../../../../common/utils/getTripContents';
import styles from '../../index.module.scss';
import {
    bookingActions,
    plannerActions,
} from '../../redux/actions';
import {
    bookingStatusSelector,
    bookingTripSelector,
    isEventBusySelector,
    isTransferSelectionRequiredSelector,
    panelSelector,
} from '../../redux/store/selectors';
import { ContactFields } from './ContactFields';

export const ContactForm: FC = () => {
    const trip = useSelector(bookingTripSelector);
    const transferSelectionRequired = useSelector(isTransferSelectionRequiredSelector);
    const error = useParamsSelector(bookingStatusSelector, RuntimeStatuses.Error);

    const busy = useSelector(isEventBusySelector);
    const open = useSelector(panelSelector) === 'contacts';
    const form = useRef<HTMLFormElement>(null);
    const { setPanel } = useActions(plannerActions);
    const {
        bookTrip,
        validateContacts,
    } = useActions(bookingActions);

    useEffect(() => {
        if (!open) return;

        form.current?.scrollIntoView?.({ block: 'center' });
        form.current?.querySelector('input')?.focus({ preventScroll: true });
    }, [open]);

    const handleSubmit: SubmitEventHandler<HTMLFormElement> = (event) => {
        event.preventDefault();

        if (busy) return;

        validateContacts();
        const invalid = event.currentTarget.querySelector<HTMLInputElement>('input:invalid');

        if (invalid) {
            invalid.focus();

            return;
        }

        bookTrip();
    };

    const closeForm = () => {
        setPanel(null);
        window.requestAnimationFrame(() => { document.getElementById('checkout')?.focus(); });
    };

    if (!trip) return null;

    if (transferSelectionRequired) {
        return (
            <Typography {...PARAGRAPH_TEXT_PROPS}>
                Чтобы перейти к оформлению, выберите подтверждённый рейс в вариантах поездки.
            </Typography>
        );
    }

    if (!open) return null;

    return (
        <form
            aria-labelledby='contacts-title'
            className={styles.contacts}
            onSubmit={handleSubmit}
            ref={form}
            noValidate
        >
            <Typography
                {...HEADING_2_PROPS}
                id='contacts-title'
            >
                Контактные данные
            </Typography>

            <Typography {...PARAGRAPH_TEXT_PROPS}>
                Проверьте данные перед оформлением. Бронирование без оплаты.
            </Typography>

            <Typography {...PARAGRAPH_TEXT_PROPS}>
                {getTripContents(trip)}
            </Typography>

            <ContactFields />

            {error && (
                <p role='alert'>
                    <Typography {...INLINE_TEXT_PROPS}>
                        Не удалось оформить поездку. Попробуйте ещё раз.
                    </Typography>
                </p>
            )}

            <Typography
                {...PARAGRAPH_TEXT_PROPS}
                className={styles.payable}
            >
                {`К оформлению · ${formatPrice(trip.totalPrice)} за ${trip.people} чел.`}
            </Typography>

            <button
                className={styles.primary}
                disabled={busy}
                type='submit'
            >
                Забронировать поездку
            </button>

            <button
                className={styles.closeContacts}
                onClick={closeForm}
                type='button'
            >
                Свернуть
            </button>
        </form>
    );
};
