import { type FC } from 'react';

import ChevronRight from '../../../../common/assets/icons/chevronRight.svg';
import { Typography } from '../../../../common/components/Typography';
import { INLINE_TEXT_PROPS } from '../../../../common/constants/typography';
import { ROUTING_URLS } from '../../../../common/constants/urls';
import {
    TextPatterns,
    TextTags,
} from '../../../../common/enums/common';
import { navigation } from '../../../../common/utils/navigation';
import styles from '../../index.module.scss';

const openAllEvents = () => {
    navigation(ROUTING_URLS.URL_EVENTS, { state: { searchEvents: true } });
};

export const FeaturedEventsHeading: FC = () => (
    <div className={styles.heading}>
        <Typography
            id='featured-events-title'
            pattern={TextPatterns.H2}
            tagName={TextTags.Heading2}
        >
            Яркие события
        </Typography>

        <Typography
            pattern={TextPatterns.Inherit}
            tagName={TextTags.Paragraph}
        >
            Афиша концертов, матчей, спектаклей и фестивалей
        </Typography>

        <div
            className={styles.allEvents}
            onClick={openAllEvents}
            role='link'
            tabIndex={0}
        >
            <Typography {...INLINE_TEXT_PROPS}>Все события</Typography>

            <ChevronRight aria-hidden='true' />
        </div>
    </div>
);
