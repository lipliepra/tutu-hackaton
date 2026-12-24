import { type FC } from 'react';

import styles from '../../index.module.scss';
import { FeaturedEventsContent } from './FeaturedEventsContent';
import { FeaturedEventsHeading } from './FeaturedEventsHeading';
import { FeaturedEventsTabs } from './FeaturedEventsTabs';

export const FeaturedEvents: FC = () => (
    <section
        aria-labelledby='featured-events-title'
        className={styles.section}
    >
        <FeaturedEventsHeading />

        <FeaturedEventsTabs />

        <FeaturedEventsContent />
    </section>
);
