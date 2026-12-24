import { type FC } from 'react';

import { Typography } from '../../../common/components/Typography';
import {
    TextPatterns,
    TextTags,
} from '../../../common/enums/common';
import { useActions } from '../../../common/hooks/useActions';
import { EventSearch } from '../../../modules/dashboard';
import concertPhoto from '../assets/the-neighbourhood.jpg';
import styles from '../index.module.scss';
import { eventsPageActions } from '../redux/actions';

export const SearchHeader: FC = () => {
    const { getEvents } = useActions(eventsPageActions);

    return (
        <div
            className={styles.hero}
            id='event-search'
        >
            <Typography
                className={styles.title}
                pattern={TextPatterns.Inherit}
                tagName={TextTags.Heading1}
            >
                Поиск событий
            </Typography>

            <a
                aria-label='Источник фотографии The Neighbourhood на Wikimedia Commons'
                className={styles.concert}
                href='https://commons.wikimedia.org/wiki/File:2018_RiP_-_The_Neighbourhood_-_by_2eight_-_3SC8723.jpg'
                rel='noreferrer'
                target='_blank'
            >
                <img
                    alt='The Neighbourhood на сцене фестиваля Rock im Park'
                    className={styles.photo}
                    src={concertPhoto}
                />
            </a>

            <EventSearch onSearch={getEvents} />
        </div>
    );
};
