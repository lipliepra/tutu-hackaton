import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../common/components/Typography';
import {
    INLINE_TEXT_PROPS,
    STRONG_TEXT_PROPS,
} from '../../../common/constants/typography';
import { useActions } from '../../../common/hooks/useActions';
import { eventPageActions } from '../redux/actions';
import {
    eventErrorSelector,
    groupTransferSelector,
    isIncompleteSelector,
    planErrorMessageSelector,
    transferRestrictionSelector,
} from '../redux/store/selectors';

export const PlanError: FC = () => {
    const message = useSelector(planErrorMessageSelector);
    const incomplete = useSelector(isIncompleteSelector);

    const error = useSelector(eventErrorSelector);
    const group = useSelector(groupTransferSelector);
    const restriction = useSelector(transferRestrictionSelector);
    const { getEvent } = useActions(eventPageActions);

    if (error) {
        return (
            <p
                id='plan-error'
                role='alert'
                tabIndex={-1}
            >
                <Typography {...INLINE_TEXT_PROPS}>Не удалось проверить маршруты. </Typography>

                <button
                    onClick={getEvent}
                    type='button'
                >
                    Повторить
                </button>
            </p>
        );
    }

    if (!message) return null;

    return (
        <p
            id='plan-error'
            role='alert'
            tabIndex={-1}
        >
            {group?.status === 'collecting' && !restriction && (
                <Typography {...STRONG_TEXT_PROPS}>Подтверждённого маршрута пока нет. </Typography>
            )}

            {incomplete && (
                <Typography {...STRONG_TEXT_PROPS}>
                    Условия поездки уточняются.
                    {' '}
                </Typography>
            )}

            <Typography {...INLINE_TEXT_PROPS}>
                {message}

                {' '}
                Измените дату или город отправления.
            </Typography>
        </p>
    );
};
