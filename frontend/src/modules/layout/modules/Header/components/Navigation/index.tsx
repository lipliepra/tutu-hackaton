import { useMatch } from 'react-router';

import Heart from '../../../../../../common/assets/icons/heart.svg';
import Support from '../../../../../../common/assets/icons/support.svg';
import { ROUTING_URLS } from '../../../../../../common/constants/urls';
import styles from '../index.module.scss';

export const Navigation = () => {
    const isEventsPage = Boolean(useMatch(`${ROUTING_URLS.URL_EVENTS}/*`));

    return (
        <nav
            aria-label='Главное меню'
            className={styles.links}
        >
            {!isEventsPage && <span>Это выгодно!</span>}

            {!isEventsPage && <span>Маршруты</span>}

            <span>Справочная</span>

            <span>Путеводитель</span>

            {!isEventsPage && (
                <span>
                    <Heart aria-hidden='true' />
                    Избранное
                </span>
            )}

            <span>
                <Support aria-hidden='true' />
                Обращения
            </span>
        </nav>
    );
};
