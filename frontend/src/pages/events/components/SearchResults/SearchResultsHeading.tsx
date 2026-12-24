import {
    type FC,
    Fragment,
} from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import { CATEGORIES } from '../../../../common/constants/categories';
import {
    INLINE_TEXT_PROPS,
    PARAGRAPH_TEXT_PROPS,
} from '../../../../common/constants/typography';
import {
    TextPatterns,
    TextTags,
} from '../../../../common/enums/common';
import { RuntimeStatuses } from '../../../../common/enums/statuses';
import { useActions } from '../../../../common/hooks/useActions';
import { useParamsSelector } from '../../../../common/hooks/useParamSelector';
import { DESTINATIONS } from '../../../../modules/dashboard/constants';
import { getConditions } from '../../../../modules/dashboard/utils/getConditions';
import { FORMATS } from '../../constants';
import styles from '../../index.module.scss';
import { searchResultsActions } from '../../redux/actions';
import {
    categorySelector,
    eventsCountSelector,
    eventsStatusSelector,
    formatSelector,
    submittedSearchSelector,
} from '../../redux/store/selectors';

export const SearchResultsHeading: FC = () => {
    const ready = useParamsSelector(eventsStatusSelector, RuntimeStatuses.Ready);
    const count = useSelector(eventsCountSelector);

    const fields = useSelector(submittedSearchSelector);
    const category = useSelector(categorySelector);
    const format = useSelector(formatSelector);

    const { resetFilters } = useActions(searchResultsActions);

    const summary = fields && [
        fields.destination !== DESTINATIONS[0] && fields.destination,
        getConditions(fields),
        fields.query,
        category && CATEGORIES[category].label,
        format && FORMATS.find((item) => item.value === format)?.label,
    ].filter(Boolean).join(' · ');

    return (
        <Fragment>
            <Typography
                id='results-title'
                pattern={TextPatterns.Inherit}
                tagName={TextTags.Heading2}
            >
                Найдено событий
                {ready && <Typography {...INLINE_TEXT_PROPS}>{String(count)}</Typography>}
            </Typography>

            <Typography
                {...PARAGRAPH_TEXT_PROPS}
                className={styles.note}
            >
                Время местное. Цены указаны за всех участников поездки.
            </Typography>

            {summary && (
                <div className={styles.activeFilters}>
                    <Typography {...INLINE_TEXT_PROPS}>{summary}</Typography>

                    <button
                        onClick={resetFilters}
                        type='button'
                    >
                        Сбросить фильтры
                    </button>
                </div>
            )}
        </Fragment>
    );
};
