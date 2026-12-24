import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { EventCategoryTabs } from '../../../../common/components/EventCategoryTabs';
import { useActions } from '../../../../common/hooks/useActions';
import { featuredEventsActions } from '../../redux/actions';
import { categorySelector } from '../../redux/store/selectors';

export const FeaturedEventsTabs: FC = () => {
    const category = useSelector(categorySelector);

    const { setCategory } = useActions(featuredEventsActions);

    return (
        <EventCategoryTabs
            category={category}
            onChange={setCategory}
        />
    );
};
