import { type FC } from 'react';

import styles from '../../index.module.scss';
import { type IServiceTabProps } from '../../types';

export const ServiceTab: FC<IServiceTabProps> = ({
    label,
    icon: Icon,
    selected = false,
    badge,
}) => (
    <button
        aria-selected={selected}
        className={styles.tab}
        disabled={!selected}
        role='tab'
        type='button'
        aria-controls={selected
            ? 'events-panel'
            : undefined}
        id={selected
            ? 'events-tab'
            : undefined}
    >
        <span className={styles.icon}>
            <Icon aria-hidden='true' />
        </span>

        {label}

        {badge && (
            <span
                aria-hidden='true'
                className={styles.badge}
            >
                {badge}
            </span>
        )}
    </button>
);
