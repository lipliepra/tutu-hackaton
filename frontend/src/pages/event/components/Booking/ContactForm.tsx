import {
    type FC,
    type SubmitEventHandler,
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
import styles from '../../index.module.scss';
import { bookingActions } from '../../redux/actions';
import {
    bookingStatusSelector,
    bookingTripSelector,
    isTransferSelectionRequiredSelector,
} from '../../redux/store/selectors';
import { ContactFields } from './ContactFields';

export const ContactForm: FC = () => {
    const trip = useSelector(bookingTripSelector);
    const transferSelectionRequired = useSelector(isTransferSelectionRequiredSelector);
    const pending = useParamsSelector(bookingStatusSelector, RuntimeStatuses.Loading);
    const error = useParamsSelector(bookingStatusSelector, RuntimeStatuses.Error);

    const { bookTrip } = useActions(bookingActions);

    const handleSubmit: SubmitEventHandler<HTMLFormElement> = (event) => {
        event.preventDefault();

        if (pending || !event.currentTarget.checkValidity()) return;

        bookTrip();
    };

    if (!trip) return null;

    if (transferSelectionRequired) {
        return (
            <Typography {...PARAGRAPH_TEXT_PROPS}>
                Чтобы перейти к оформлению, выберите подтверждённый рейс в вариантах поездки.
            </Typography>
        );
    }

    return (
        <form
            aria-labelledby='contacts-title'
            autoComplete='off'
            className={styles.contacts}
            onSubmit={handleSubmit}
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
                disabled={pending}
                type='submit'
            >
                Забронировать поездку
            </button>
        </form>
    );
};
