import { type FC } from 'react';

import { Typography } from '../../../../common/components/Typography';
import { INLINE_TEXT_PROPS } from '../../../../common/constants/typography';
import { useContactField } from '../../hooks';

export const ContactNameField: FC = () => {
    const field = useContactField('name');

    return (
        <label>
            <Typography {...INLINE_TEXT_PROPS}>Имя</Typography>

            <input
                {...field}
                maxLength={80}
                pattern='.*\S.*'
                placeholder='Анна'
                required
            />
        </label>
    );
};
