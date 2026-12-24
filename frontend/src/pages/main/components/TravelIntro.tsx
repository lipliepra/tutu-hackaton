import { type FC } from 'react';

import RatingStars from '../../../common/assets/icons/ratingStars.svg';
import ShieldCheck from '../../../common/assets/icons/shieldCheck.svg';
import Traveler from '../../../common/assets/icons/traveler.svg';
import { Typography } from '../../../common/components/Typography';
import { INLINE_TEXT_PROPS } from '../../../common/constants/typography';
import {
    TextPatterns,
    TextTags,
} from '../../../common/enums/common';
import styles from '../index.module.scss';

export const TravelIntro: FC = () => (
    <div className={styles.intro}>
        <Typography
            className={styles.promo}
            pattern={TextPatterns.Inherit}
        >
            Выгодные авиабилеты
        </Typography>

        <Typography
            pattern={TextPatterns.H1}
            tagName={TextTags.Heading1}
        >
            Куда поедем за впечатлениями?
        </Typography>

        <Typography
            className={styles.description}
            pattern={TextPatterns.Inherit}
            tagName={TextTags.Paragraph}
        >
            Подберём событие, дорогу туда и обратно и посчитаем стоимость поездки
        </Typography>

        <div className={styles.facts}>
            <Typography {...INLINE_TEXT_PROPS}>
                <ShieldCheck aria-hidden='true' />

                23 года работаем для вас
            </Typography>

            <Typography {...INLINE_TEXT_PROPS}>
                <Traveler aria-hidden='true' />

                42 млн путешествуют с нами
            </Typography>

            <Typography {...INLINE_TEXT_PROPS}>
                <RatingStars
                    aria-hidden='true'
                    className={styles.stars}
                />

                4,9 — рейтинг приложения
            </Typography>
        </div>
    </div>
);
