import { Typography } from '../components/Typography';
import { navigation } from '../utils/navigation';
import { ROUTING_URLS } from '../constants/urls';
import {
    TextPatterns,
    TextTags,
} from '../enums/common';
import styles from './NothingFoundPage.module.scss';

export const NothingFoundPage = () => (
    <div className='container aic jcc'>
        <Typography
            dataTestId='nothingFoundPageHeaderTitle'
            pattern={TextPatterns.H1}
            tagName={TextTags.Heading1}
        >
            Страница не найдена...
        </Typography>

        <button
            className={styles.homeButton}
            data-test-id='nothingFoundPageButtonButton'
            onClick={() => { navigation(ROUTING_URLS.URL_MAIN); }}
            type='button'
        >
            Вернуться на главную
        </button>
    </div>
);
