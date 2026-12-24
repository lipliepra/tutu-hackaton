import { Link } from 'react-router';

import Logo from '../../../../../common/assets/icons/logo.svg';
import { ROUTING_URLS } from '../../../../../common/constants/urls';
import styles from './index.module.scss';

export const HeaderLogo = () => (
    <Link
        aria-label='Туту — на главную'
        className={styles.logo}
        to={ROUTING_URLS.URL_MAIN}
    >
        <Logo aria-hidden='true' />
    </Link>
);
