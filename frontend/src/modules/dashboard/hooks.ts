import { type ChangeEventHandler } from 'react';

import { useActions } from '../../common/hooks/useActions';
import { useParamsSelector } from '../../common/hooks/useParamSelector';
import { dashboardActions } from './redux/actions';
import { searchFieldSelector } from './redux/store/selectors';
import { type TSearchField } from './types';

export const useSearchField = (field: TSearchField) => {
    const value = useParamsSelector(searchFieldSelector, field);

    const { changeSearchField } = useActions(dashboardActions);

    const handleChange: ChangeEventHandler<HTMLInputElement | HTMLSelectElement> = (event) => {
        changeSearchField({
            field,
            value: event.currentTarget.value,
        });
    };

    return {
        value,
        onChange: handleChange,
    };
};
