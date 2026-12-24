import { type FC } from 'react';

import { Typography } from '../../../../common/components/Typography';
import {
    HEADING_3_PROPS,
    PARAGRAPH_TEXT_PROPS,
} from '../../../../common/constants/typography';
import styles from '../../index.module.scss';
import { DocumentList } from './DocumentList';

export const TripDocuments: FC = () => (
    <section
        aria-labelledby='documents-title'
        className={styles.documents}
    >
        <Typography
            {...HEADING_3_PROPS}
            id='documents-title'
        >
            Билеты и ваучеры
        </Typography>

        <Typography {...PARAGRAPH_TEXT_PROPS}>
            Откройте документ, чтобы посмотреть детали или скачать его. Время местное.
        </Typography>

        <DocumentList />
    </section>
);
