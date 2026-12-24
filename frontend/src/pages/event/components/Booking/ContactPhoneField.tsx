import { type FC } from 'react';

import { Typography } from '../../../../common/components/Typography';
import { INLINE_TEXT_PROPS } from '../../../../common/constants/typography';
import { useContactField } from '../../hooks';

export const ContactPhoneField: FC = () => {
    const field = useContactField('phone');

    return (
        <label>
            <Typography {...INLINE_TEXT_PROPS}>Телефон</Typography>

            <input
                {...field}
                autoComplete='tel'
                maxLength={22}
                pattern='\+?(?:[ \(\)\-]*[0-9]){7,15}'
                placeholder='+7 900 000-00-00'
                title='Введите номер из 7–15 цифр'
                type='tel'
                required
            />

            {field['aria-invalid'] && (
                <Typography
                    {...INLINE_TEXT_PROPS}
                    id={`error-${field.name}`}
                >
                    Введите номер из 7–15 цифр
                </Typography>
            )}
        </label>
    );
};
