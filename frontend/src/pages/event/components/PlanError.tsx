import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../common/components/Typography';
import {
    INLINE_TEXT_PROPS,
    STRONG_TEXT_PROPS,
} from '../../../common/constants/typography';
import {
    isIncompleteSelector,
    planErrorMessageSelector,
} from '../redux/store/selectors';

export const PlanError: FC = () => {
    const message = useSelector(planErrorMessageSelector);
    const incomplete = useSelector(isIncompleteSelector);

    if (!message) return null;

    return (
        <p role='alert'>
            {incomplete && (
                <Typography {...STRONG_TEXT_PROPS}>
                    Условия поездки уточняются.
                    {' '}
                </Typography>
            )}

            <Typography {...INLINE_TEXT_PROPS}>{message}</Typography>
        </p>
    );
};
