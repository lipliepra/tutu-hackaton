import { useMatch } from 'react-router';

import { ROUTING_URLS } from '../../../../../common/constants/urls';
import { HeaderLogo } from './HeaderLogo';
import { Navigation } from './Navigation';
import { Toolbar } from './Toolbar';
import styles from './index.module.scss';

export const Header = () => {
    const isEventsPage = Boolean(useMatch(`${ROUTING_URLS.URL_EVENTS}/*`));

    return (
        <header className='header'>
            <div className={styles.container}>
                <div className={styles.brand}>
                    <HeaderLogo />

                    {isEventsPage && <span className={styles.section}>События</span>}
                </div>

                <Navigation />

                <Toolbar />
            </div>
        </header>
    );
};
