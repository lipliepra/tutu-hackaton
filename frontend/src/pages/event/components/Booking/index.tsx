import { type FC } from 'react';

import styles from '../../index.module.scss';
import { BookingHeading } from './BookingHeading';
import { ContactForm } from './ContactForm';
import { TripDetails } from './TripDetails';

export const Booking: FC = () => (
    <section
        aria-labelledby='booking-title'
        className={styles.booking}
    >
        <BookingHeading />

        <TripDetails />

        <ContactForm />
    </section>
);
