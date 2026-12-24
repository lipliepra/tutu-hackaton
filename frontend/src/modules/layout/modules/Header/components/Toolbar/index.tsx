import {
    type FC,
    Fragment,
} from 'react';
import { Link } from 'react-router';

import Bookmark from '../../../../../../common/assets/icons/bookmark.svg';
import Login from '../../../../../../common/assets/icons/login.svg';
import Menu from '../../../../../../common/assets/icons/menu.svg';
import { ROUTING_URLS } from '../../../../../../common/constants/urls';
import { usePrefetchRoute } from '../../../../../../common/hooks/usePrefetchRoute';
import styles from '../index.module.scss';

export const Toolbar: FC = () => {
    const prefetchHandlers = usePrefetchRoute(ROUTING_URLS.URL_TRIPS);

    return (
        <Fragment>
            <Link
                {...prefetchHandlers}
                aria-label='Мои поездки'
                className={styles.trips}
                title='Мои поездки'
                to={ROUTING_URLS.URL_TRIPS}
            >
                <Bookmark aria-hidden='true' />

                <span>Мои поездки</span>
            </Link>

            <button
                className={styles.login}
                type='button'
                disabled
            >
                <Login aria-hidden='true' />
                Войти
            </button>

            <button
                aria-label='Меню'
                className={styles.menu}
                type='button'
                disabled
            >
                <Menu aria-hidden='true' />
            </button>
        </Fragment>
    );
};
