import { type FC } from 'react';

import { DASHBOARD_SERVICES } from '../../constants';
import styles from '../../index.module.scss';
import { ServiceTab } from './ServiceTab';

export const ServiceTabs: FC = () => (
    <div className={styles.scroller}>
        <div
            aria-label='Сервисы Туту'
            className={styles.services}
            role='tablist'
        >
            {DASHBOARD_SERVICES.map((service) => (
                <ServiceTab
                    {...service}
                    key={service.label}
                />
            ))}
        </div>
    </div>
);
