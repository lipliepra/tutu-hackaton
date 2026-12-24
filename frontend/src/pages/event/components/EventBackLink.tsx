import { type FC } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router';

import ArrowLeft from '../../../common/assets/icons/arrowLeft.svg';
import { Typography } from '../../../common/components/Typography';
import { INLINE_TEXT_PROPS } from '../../../common/constants/typography';
import styles from '../index.module.scss';
import { eventSourceSelector } from '../redux/store/selectors';

export const EventBackLink: FC = () => {
    const source = useSelector(eventSourceSelector);

    if (!source) return null;

    return (
        <Link
            className={styles.back}
            to={source.backTo}
        >
            <ArrowLeft aria-hidden='true' />

            <Typography {...INLINE_TEXT_PROPS}>{source.label}</Typography>
        </Link>
    );
};
