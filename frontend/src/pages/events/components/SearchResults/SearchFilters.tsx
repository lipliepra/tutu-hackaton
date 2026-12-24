import {
    type FC,
    Fragment,
} from 'react';
import { useSelector } from 'react-redux';

import { EventCategoryTabs } from '../../../../common/components/EventCategoryTabs';
import { useActions } from '../../../../common/hooks/useActions';
import { searchResultsActions } from '../../redux/actions';
import { categorySelector } from '../../redux/store/selectors';
import { TripFilters } from './TripFilters';

export const SearchFilters: FC = () => {
    const category = useSelector(categorySelector);

    const { selectCategory } = useActions(searchResultsActions);

    return (
        <Fragment>
            <EventCategoryTabs
                category={category}
                onChange={selectCategory}
            />

            <TripFilters />
        </Fragment>
    );
};
