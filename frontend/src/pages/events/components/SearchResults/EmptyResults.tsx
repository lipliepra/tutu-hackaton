import {
    type FC,
    useEffect,
} from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import {
    HEADING_3_PROPS,
    PARAGRAPH_TEXT_PROPS,
} from '../../../../common/constants/typography';
import { useActions } from '../../../../common/hooks/useActions';
import { formatPrice } from '../../../../common/utils/formatTravel';
import { SUGGESTIONS } from '../../constants';
import styles from '../../index.module.scss';
import { searchResultsActions } from '../../redux/actions';
import {
    categorySelector,
    suggestionSelector,
} from '../../redux/store/selectors';

const editSearch = () => {
    const field = document.querySelector<HTMLElement>('#event-search select');

    field?.focus({ preventScroll: true });
    field?.scrollIntoView?.({ block: 'center' });
};

export const EmptyResults: FC = () => {
    const category = useSelector(categorySelector);
    const suggestion = useSelector(suggestionSelector);

    const {
        applySuggestion,
        checkAlternatives,
    } = useActions(searchResultsActions);

    useEffect(() => {
        checkAlternatives();
    }, [
        category,
        checkAlternatives,
    ]);

    if (suggestion === 'error') {
        return (
            <div
                className={styles.message}
                role='alert'
            >
                <Typography {...PARAGRAPH_TEXT_PROPS}>Не удалось проверить другие варианты</Typography>

                <button
                    onClick={checkAlternatives}
                    type='button'
                >
                    Повторить
                </button>
            </div>
        );
    }

    if (!suggestion) return <Typography {...PARAGRAPH_TEXT_PROPS}>Проверяем другие варианты…</Typography>;

    const price = typeof suggestion === 'number';

    return (
        <div className={styles.message}>
            <Typography {...HEADING_3_PROPS}>По этим условиям поездок нет</Typography>

            {price && (
                <Typography {...PARAGRAPH_TEXT_PROPS}>
                    {`Минимальная стоимость за группу — ${formatPrice(suggestion)}`}
                </Typography>
            )}

            <button
                type='button'
                onClick={suggestion === 'edit'
                    ? editSearch
                    : applySuggestion}
            >
                {price
                    ? `Увеличить бюджет до ${formatPrice(suggestion)}`
                    : SUGGESTIONS[suggestion]}
            </button>
        </div>
    );
};
