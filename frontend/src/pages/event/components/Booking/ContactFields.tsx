import { type FC } from 'react';

import styles from '../../index.module.scss';
import { ContactEmailField } from './ContactEmailField';
import { ContactNameField } from './ContactNameField';
import { ContactPhoneField } from './ContactPhoneField';

export const ContactFields: FC = () => (
    <div className={styles.inputs}>
        <ContactNameField />

        <ContactPhoneField />

        <ContactEmailField />
    </div>
);
