import { type FC } from 'react';

import { EventSearch } from '../components/EventSearch';
import { ServiceTabs } from '../components/ServiceTabs';
import styles from '../index.module.scss';

export const Dashboard: FC = () => (
    <section
        aria-label='Сервисы и поиск событий'
        className={styles.dashboard}
    >
        <ServiceTabs />

        <div
            aria-labelledby='events-tab'
            id='events-panel'
            role='tabpanel'
        >
            <EventSearch compact />
        </div>
    </section>
);
