import { type FC } from 'react';

import { ROUTING_URLS } from '../../../../common/constants/urls';
import { usePrefetchRoute } from '../../../../common/hooks/usePrefetchRoute';
import styles from '../../index.module.scss';
import { type ISearchButtonProps } from '../../types';

export const SearchButton: FC<ISearchButtonProps> = ({
    isTrip,
    prefetch,
}) => {
    const prefetchHandlers = usePrefetchRoute(ROUTING_URLS.URL_EVENTS, prefetch);

    return (
        <button
            {...prefetchHandlers}
            type='submit'
            className={isTrip
                ? styles.plan
                : styles.submit}
        >
            {isTrip
                ? 'Спланировать поездку'
                : 'Найти события'}
        </button>
    );
};
