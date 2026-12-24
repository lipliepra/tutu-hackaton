import {
    type FC,
    Fragment,
} from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router';

import { Typography } from '../../../common/components/Typography';
import {
    INLINE_TEXT_PROPS,
    PARAGRAPH_TEXT_PROPS,
} from '../../../common/constants/typography';
import { ROUTING_URLS } from '../../../common/constants/urls';
import {
    TextPatterns,
    TextTags,
} from '../../../common/enums/common';
import { isShowNothingFoundSelector } from '../redux/store/selectors';

export const TripsHeading: FC = () => {
    const isEmpty = useSelector(isShowNothingFoundSelector);

    return (
        <Fragment>
            <Typography
                pattern={TextPatterns.Inherit}
                tagName={TextTags.Heading1}
            >
                Мои поездки
            </Typography>

            {isEmpty && (
                <Typography {...PARAGRAPH_TEXT_PROPS}>
                    Здесь появятся ваши бронирования и заявки на трансфер.
                </Typography>
            )}

            <Link
                state={{ searchEvents: true }}
                to={ROUTING_URLS.URL_EVENTS}
            >
                <Typography {...INLINE_TEXT_PROPS}>Найти события</Typography>
            </Link>
        </Fragment>
    );
};
