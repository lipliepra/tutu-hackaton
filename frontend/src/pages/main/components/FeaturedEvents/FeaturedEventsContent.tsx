import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { PageLoader } from '../../../../common/components/PageLoader';
import { Typography } from '../../../../common/components/Typography';
import { INLINE_TEXT_PROPS } from '../../../../common/constants/typography';
import {
    TextPatterns,
    TextTags,
} from '../../../../common/enums/common';
import { RuntimeStatuses } from '../../../../common/enums/statuses';
import { useActions } from '../../../../common/hooks/useActions';
import { useParamsSelector } from '../../../../common/hooks/useParamSelector';
import { featuredEventsActions } from '../../redux/actions';
import {
    categorySelector,
    isMainLoadingSelector,
    isShowNothingFoundSelector,
    mainStatusSelector,
} from '../../redux/store/selectors';
import { EventCarousel } from './EventCarousel';

export const FeaturedEventsContent: FC = () => {
    const isLoading = useSelector(isMainLoadingSelector);
    const isError = useParamsSelector(mainStatusSelector, RuntimeStatuses.Error);
    const isEmpty = useSelector(isShowNothingFoundSelector);
    const category = useSelector(categorySelector);

    const { getMainEvents } = useActions(featuredEventsActions);

    if (isLoading) return <PageLoader />;

    if (isError) {
        return (
            <div role='alert'>
                <Typography {...INLINE_TEXT_PROPS}>Не удалось загрузить события.</Typography>

                <button
                    onClick={getMainEvents}
                    type='button'
                >
                    Повторить
                </button>
            </div>
        );
    }

    if (isEmpty) {
        return (
            <Typography
                pattern={TextPatterns.Inherit}
                tagName={TextTags.Paragraph}
            >
                Пока нет событий
            </Typography>
        );
    }

    return <EventCarousel key={category} />;
};
