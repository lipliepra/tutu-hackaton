import { type FC } from 'react';

import styles from '../../index.module.scss';
import { BookingHeading } from './BookingHeading';
import { CheckoutButton } from './CheckoutButton';
import { ContactForm } from './ContactForm';
import { TripDetails } from './TripDetails';

export const Booking: FC = () => (
    <section
        aria-labelledby='booking-title'
        className={styles.booking}
        id='trip-result'
    >
        <BookingHeading />

        <TripDetails />

        <CheckoutButton />

        <ContactForm />
    </section>
);
