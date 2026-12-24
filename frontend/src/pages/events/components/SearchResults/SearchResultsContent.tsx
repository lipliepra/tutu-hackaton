import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { PageLoader } from '../../../../common/components/PageLoader';
import { Typography } from '../../../../common/components/Typography';
import {
    TextPatterns,
    TextTags,
} from '../../../../common/enums/common';
import { RuntimeStatuses } from '../../../../common/enums/statuses';
import { useParamsSelector } from '../../../../common/hooks/useParamSelector';
import styles from '../../index.module.scss';
import {
    eventsStatusSelector,
    isShowNothingFoundSelector,
} from '../../redux/store/selectors';
import { EventList } from './EventList';

export const SearchResultsContent: FC = () => {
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
                    Не удалось загрузить события
                </Typography>

                <Typography
                    pattern={TextPatterns.Inherit}
                    tagName={TextTags.Paragraph}
                >
                    Попробуйте повторить поиск.
                </Typography>
            </div>
        );
    }

    if (isEmpty) {
        return (
            <div className={styles.message}>
                <Typography
                    pattern={TextPatterns.Inherit}
                    tagName={TextTags.Heading3}
                >
                    Ничего не найдено
                </Typography>

                <Typography
                    pattern={TextPatterns.Inherit}
                    tagName={TextTags.Paragraph}
                >
                    Попробуйте выбрать другую категорию или изменить параметры поиска.
                </Typography>
            </div>
        );
    }

    return <EventList />;
};
