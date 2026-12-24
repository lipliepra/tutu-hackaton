import { type FC } from 'react';

import { RuntimeStatuses } from '../../../../common/enums/statuses';
import { useParamsSelector } from '../../../../common/hooks/useParamSelector';
import styles from '../../index.module.scss';
import { eventsStatusSelector } from '../../redux/store/selectors';
import { SearchFilters } from './SearchFilters';
import { SearchResultsContent } from './SearchResultsContent';
import { SearchResultsHeading } from './SearchResultsHeading';

export const SearchResults: FC = () => {
    const isInitial = useParamsSelector(eventsStatusSelector, RuntimeStatuses.BeforeInitial);

    if (isInitial) return <SearchFilters />;

    return (
        <section
            aria-labelledby='results-title'
            className={styles.results}
        >
            <SearchResultsHeading />

            <SearchFilters />

            <SearchResultsContent />
        </section>
    );
};
