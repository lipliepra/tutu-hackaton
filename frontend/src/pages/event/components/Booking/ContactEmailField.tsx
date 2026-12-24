import { type FC } from 'react';

import { Typography } from '../../../../common/components/Typography';
import { INLINE_TEXT_PROPS } from '../../../../common/constants/typography';
import { useContactField } from '../../hooks';

export const ContactEmailField: FC = () => {
    const field = useContactField('email');

    return (
        <label>
            <Typography {...INLINE_TEXT_PROPS}>Электронная почта</Typography>

            <input
                {...field}
                placeholder='anna@example.com'
                type='email'
                required
            />
        </label>
    );
};
