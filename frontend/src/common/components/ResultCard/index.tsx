import { type FC } from 'react';
import { Link } from 'react-router';
import { parseISO } from 'date-fns';

import { CATEGORIES } from '../../constants/categories';
import {
    dateFormat,
    priceFormat,
} from '../../constants/formats';
import {
    INLINE_TEXT_PROPS,
    PARAGRAPH_TEXT_PROPS,
} from '../../constants/typography';
import { ROUTING_URLS } from '../../constants/urls';
import {
    TextPatterns,
    TextTags,
} from '../../enums/common';
import { usePrefetchRoute } from '../../hooks/usePrefetchRoute';
import { type IEventSearchItem } from '../../types/events';
import { EventCover } from '../EventCover';
import { Typography } from '../Typography';
import { type IResultCardProps } from './types';
import styles from './index.module.scss';

const returnInfo = ({
    route,
    origin,
    returnDate,
}: IEventSearchItem) => {
    if (!route) return null;

    const mode = route.connection
        ? 'Автобус и самолёт'
        : route.mode;

    const nights = [
        'без ночёвки',
        '1 ночь',
        '2 ночи'][route.options.nights];

    return `${mode} · ${nights} · Возвращение в ${origin}, ${dateFormat.format(parseISO(returnDate))} в ${route.homeAt.slice(11)}`;
};

const ticketLabel = ({
    hasTicket,
    people,
    price,
}: IEventSearchItem) => {
    if (hasTicket) return 'Билет уже есть';

    return `${people === 1
        ? 'Билет'
        : 'Билеты'} · ${priceFormat.format(price * people)} ₽`;
};

const categoryLabel = (event: IEventSearchItem) => event.sport ?? CATEGORIES[event.category].label;

export const ResultCard: FC<IResultCardProps> = ({
    event,
    bookingId,
}) => {
    const {
        title,
        city,
        venue,
        category,
        imageUrl,
        date,
        time,
        transportPrice,
        people,
        totalPrice,
        route,
        accommodationPrice,
    } = event;

    const { Icon } = CATEGORIES[category];

    const prefetchHandlers = usePrefetchRoute(ROUTING_URLS.URL_EVENT);

    return (
        <article className={styles.card}>
            <EventCover imageUrl={imageUrl} />

            <div className={styles.info}>
                <div className={styles.details}>
                    <Typography
                        {...INLINE_TEXT_PROPS}
                        className={styles[category]}
                    >
                        <Icon aria-hidden='true' />

                        {categoryLabel(event)}
                    </Typography>

                    <time dateTime={`${date}T${time}`}>
                        <Typography {...INLINE_TEXT_PROPS}>
                            {`${dateFormat.format(parseISO(date))}, ${time}`}
                        </Typography>
                    </time>
                </div>

                <Typography
                    pattern={TextPatterns.Inherit}
                    tagName={TextTags.Heading3}
                >
                    <Link
                        {...prefetchHandlers}
                        className={styles.link}
                        state={{ fromSearch: !bookingId }}
                        to={{
                            pathname: `${ROUTING_URLS.URL_EVENTS}/${event.id}`,
                            search: bookingId
                                ? `?bookingId=${encodeURIComponent(bookingId)}`
                                : '',
                        }}
                    >
                        {title}
                    </Link>
                </Typography>

                <Typography {...PARAGRAPH_TEXT_PROPS}>{`${city} · ${venue}`}</Typography>

                {route && (
                    <Typography
                        {...PARAGRAPH_TEXT_PROPS}
                        className={styles.return}
                    >
                        {returnInfo(event)}
                    </Typography>
                )}
            </div>

            <div className={styles.cost}>
                {!bookingId && <Typography {...PARAGRAPH_TEXT_PROPS}>Поездка от</Typography>}

                <Typography
                    {...PARAGRAPH_TEXT_PROPS}
                    className={styles.total}
                >
                    <Typography
                        pattern={TextPatterns.Inherit}
                        tagName={TextTags.Strong}
                    >
                        {`${priceFormat.format(totalPrice)} ₽`}
                    </Typography>

                    {`за ${people} чел.`}
                </Typography>

                <Typography {...PARAGRAPH_TEXT_PROPS}>{ticketLabel(event)}</Typography>

                {people > 1 && (
                    <Typography {...PARAGRAPH_TEXT_PROPS}>
                        {`${priceFormat.format(totalPrice / people)} ₽ на человека`}
                    </Typography>
                )}

                {transportPrice > 0 && (
                    <Typography {...PARAGRAPH_TEXT_PROPS}>
                        {`Туда и обратно · ${priceFormat.format(transportPrice * people)} ₽`}
                    </Typography>
                )}

                {accommodationPrice > 0 && (
                    <Typography {...PARAGRAPH_TEXT_PROPS}>
                        {`Отель · ${priceFormat.format(accommodationPrice * people)} ₽`}
                    </Typography>
                )}
            </div>
        </article>
    );
};
