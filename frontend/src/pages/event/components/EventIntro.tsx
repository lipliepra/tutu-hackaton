import {
    type FC,
    Fragment,
} from 'react';
import { useSelector } from 'react-redux';
import { parseISO } from 'date-fns';

import Calendar from '../../../common/assets/icons/calendar.svg';
import MapPin from '../../../common/assets/icons/mapPin.svg';
import { EventCover } from '../../../common/components/EventCover';
import { Typography } from '../../../common/components/Typography';
import { CATEGORIES } from '../../../common/constants/categories';
import {
    dateFormat,
    priceFormat,
} from '../../../common/constants/formats';
import {
    HEADING_1_PROPS,
    INLINE_TEXT_PROPS,
    PARAGRAPH_TEXT_PROPS,
    STRONG_TEXT_PROPS,
} from '../../../common/constants/typography';
import styles from '../index.module.scss';
import { EventBackLink } from './EventBackLink';
import { eventSelector } from '../redux/store/selectors';

export const EventIntro: FC = () => {
    const event = useSelector(eventSelector);

    if (!event) return null;

    const {
        Icon,
        label,
    } = CATEGORIES[event.category];

    return (
        <Fragment>
            <EventBackLink />

            <div className={styles.intro}>
                <div className={styles.info}>
                    <Typography
                        {...INLINE_TEXT_PROPS}
                        className={styles.category}
                    >
                        <Icon aria-hidden='true' />

                        {event.sport ?? label}
                    </Typography>

                    <Typography {...HEADING_1_PROPS}>{event.title}</Typography>

                    <Typography {...PARAGRAPH_TEXT_PROPS}>
                        <Calendar aria-hidden='true' />

                        {`${dateFormat.format(parseISO(event.date))}, ${event.time}${event.endTime
                            ? `–${event.endTime}`
                            : ''}`}
                    </Typography>

                    <Typography {...PARAGRAPH_TEXT_PROPS}>
                        <MapPin aria-hidden='true' />

                        {`${event.city} · ${event.venue}`}
                    </Typography>

                    <Typography {...STRONG_TEXT_PROPS}>
                        {`Билет на событие от ${priceFormat.format(event.price)} ₽`}
                    </Typography>
                </div>

                <EventCover imageUrl={event.imageUrl} />
            </div>
        </Fragment>
    );
};
