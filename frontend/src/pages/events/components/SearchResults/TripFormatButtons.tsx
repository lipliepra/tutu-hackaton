import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { useActions } from '../../../../common/hooks/useActions';
import { FORMATS } from '../../constants';
import { searchResultsActions } from '../../redux/actions';
import { formatSelector } from '../../redux/store/selectors';

export const TripFormatButtons: FC = () => {
    const format = useSelector(formatSelector);

    const { selectFormat } = useActions(searchResultsActions);

    return FORMATS.map(({
        label,
        value,
    }) => (
        <button
            aria-pressed={format === value}
            key={label}
            onClick={() => { selectFormat(value); }}
            type='button'
        >
            {label}
        </button>
    ));
};
