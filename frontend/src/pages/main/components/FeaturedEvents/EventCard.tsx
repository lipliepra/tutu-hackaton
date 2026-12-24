import {
    type FC,
    Fragment,
} from 'react';
import { parseISO } from 'date-fns';

import { EventCover } from '../../../../common/components/EventCover';
import { Typography } from '../../../../common/components/Typography';
import { CATEGORIES } from '../../../../common/constants/categories';
import {
    dateFormat,
    priceFormat,
} from '../../../../common/constants/formats';
import { INLINE_TEXT_PROPS } from '../../../../common/constants/typography';
import { ROUTING_URLS } from '../../../../common/constants/urls';
import {
    TextPatterns,
    TextTags,
} from '../../../../common/enums/common';
import { useParamsSelector } from '../../../../common/hooks/useParamSelector';
import { usePrefetchRoute } from '../../../../common/hooks/usePrefetchRoute';
import { getTripContents } from '../../../../common/utils/getTripContents';
import { navigation } from '../../../../common/utils/navigation';
import styles from '../../index.module.scss';
import { featuredTripSelector } from '../../redux/store/selectors';
import { type IEventCardProps } from '../../types';

export const EventCard: FC<IEventCardProps> = ({ event }) => {
    const {
        title,
        city,
        venue,
        category,
        price,
        oldPrice,
        imageUrl,
        time,
    } = event;

    const trip = useParamsSelector(featuredTripSelector, event.id);
    const { Icon } = CATEGORIES[category];

    const prefetchHandlers = usePrefetchRoute(ROUTING_URLS.URL_EVENT);

    const openEvent = () => {
        navigation(`${ROUTING_URLS.URL_EVENTS}/${event.id}`, { state: {
            fromFeatured: true,
            suggestedOrigin: trip?.origin ?? event.suggestedOrigin,
        } });
    };

    return (
        <div
            {...prefetchHandlers}
            className={styles.card}
            onClick={openEvent}
            role='link'
            tabIndex={0}
        >
            <EventCover imageUrl={imageUrl} />

            <Typography
                {...INLINE_TEXT_PROPS}
                className={styles.ticket}
            >
                {trip
                    ? `Поездка за ${trip.people} чел.`
                    : 'Только билет на событие · за 1 человека'}
            </Typography>

            <span className={styles.price}>
                <Typography
                    pattern={TextPatterns.Inherit}
                    tagName={TextTags.Strong}
                >
                    {trip
                        ? `${priceFormat.format(trip.totalPrice)} ₽`
                        : `от ${priceFormat.format(price)} ₽`}
                </Typography>

                {!trip && oldPrice && (
                    <Fragment>
                        <Typography
                            pattern={TextPatterns.Inherit}
                            tagName={TextTags.Strikethrough}
                        >
                            {`${priceFormat.format(oldPrice)} ₽`}
                        </Typography>

                        <Typography
                            {...INLINE_TEXT_PROPS}
                            className={styles.discount}
                        >
                            {`−${Math.round((1 - price / oldPrice) * 100)}%`}
                        </Typography>
                    </Fragment>
                )}
            </span>

            <Typography
                {...INLINE_TEXT_PROPS}
                className={styles.includes}
            >
                {trip
                    ? getTripContents(trip)
                    : 'Проверить маршрут'}
            </Typography>

            <Typography
                {...INLINE_TEXT_PROPS}
                className={styles.title}
            >
                {title}
            </Typography>

            <span className={styles.details}>
                <span className={styles[category]}>
                    <Icon aria-hidden='true' />
                </span>

                <Typography {...INLINE_TEXT_PROPS}>
                    {`${dateFormat.format(parseISO(event.date))}, ${time}`}

                    <Typography
                        {...INLINE_TEXT_PROPS}
                        className={styles.place}
                    >
                        {`${city} · ${venue}`}
                    </Typography>
                </Typography>
            </span>
        </div>
    );
};
