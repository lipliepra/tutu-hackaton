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
                autoComplete='email'
                placeholder='anna@example.com'
                type='email'
                required
            />

            {field['aria-invalid'] && (
                <Typography
                    {...INLINE_TEXT_PROPS}
                    id={`error-${field.name}`}
                >
                    Укажите адрес вида name@example.ru
                </Typography>
            )}
        </label>
    );
};
