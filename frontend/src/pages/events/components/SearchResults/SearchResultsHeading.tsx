import {
    type FC,
    Fragment,
} from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import {
    INLINE_TEXT_PROPS,
    PARAGRAPH_TEXT_PROPS,
} from '../../../../common/constants/typography';
import {
    TextPatterns,
    TextTags,
} from '../../../../common/enums/common';
import { RuntimeStatuses } from '../../../../common/enums/statuses';
import { useParamsSelector } from '../../../../common/hooks/useParamSelector';
import styles from '../../index.module.scss';
import {
    eventsCountSelector,
    eventsStatusSelector,
} from '../../redux/store/selectors';

export const SearchResultsHeading: FC = () => {
    const ready = useParamsSelector(eventsStatusSelector, RuntimeStatuses.Ready);
    const count = useSelector(eventsCountSelector);

    return (
        <Fragment>
            <Typography
                id='results-title'
                pattern={TextPatterns.Inherit}
                tagName={TextTags.Heading2}
            >
                Результаты поиска
                {ready && <Typography {...INLINE_TEXT_PROPS}>{String(count)}</Typography>}
            </Typography>

            <Typography
                {...PARAGRAPH_TEXT_PROPS}
                className={styles.note}
            >
                Время местное. Цены указаны за всех участников поездки.
            </Typography>
        </Fragment>
    );
};
