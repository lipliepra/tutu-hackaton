import { type FC } from 'react';

import { type IEventCoverProps } from './types';
import styles from './index.module.scss';

export const EventCover: FC<IEventCoverProps> = ({ imageUrl }) => (
    <span
        aria-hidden='true'
        className={styles.cover}
    >
        <img
            alt=''
            loading='lazy'
            src={imageUrl}
        />
    </span>
);
