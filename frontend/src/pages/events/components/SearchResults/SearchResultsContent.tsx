import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { PageLoader } from '../../../../common/components/PageLoader';
import { Typography } from '../../../../common/components/Typography';
import {
    TextPatterns,
    TextTags,
} from '../../../../common/enums/common';
import { RuntimeStatuses } from '../../../../common/enums/statuses';
import { useActions } from '../../../../common/hooks/useActions';
import { useParamsSelector } from '../../../../common/hooks/useParamSelector';
import styles from '../../index.module.scss';
import { eventsPageActions } from '../../redux/actions';
import {
    eventsStatusSelector,
    isShowNothingFoundSelector,
} from '../../redux/store/selectors';
import { EmptyResults } from './EmptyResults';
import { EventList } from './EventList';

export const SearchResultsContent: FC = () => {
    const { getEvents } = useActions(eventsPageActions);
    const isLoading = useParamsSelector(eventsStatusSelector, RuntimeStatuses.Loading);
    const isError = useParamsSelector(eventsStatusSelector, RuntimeStatuses.Error);
    const isEmpty = useSelector(isShowNothingFoundSelector);

    if (isLoading) return <PageLoader />;

    if (isError) {
        return (
            <div
                className={styles.message}
                role='alert'
            >
                <Typography
                    pattern={TextPatterns.Inherit}
                    tagName={TextTags.Heading3}
                >
                    Не удалось проверить маршруты
                </Typography>

                <Typography
                    pattern={TextPatterns.Inherit}
                    tagName={TextTags.Paragraph}
                >
                    Параметры поиска сохранены.
                </Typography>

                <button
                    onClick={getEvents}
                    type='button'
                >
                    Повторить
                </button>
            </div>
        );
    }

    if (isEmpty) return <EmptyResults />;

    return <EventList />;
};
