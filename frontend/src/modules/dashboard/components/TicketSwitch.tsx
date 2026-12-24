import {
    type ChangeEventHandler,
    type FC,
} from 'react';

import { Typography } from '../../../common/components/Typography';
import { INLINE_TEXT_PROPS } from '../../../common/constants/typography';
import styles from '../index.module.scss';
import { type ITicketSwitchProps } from '../types';

export const TicketSwitch: FC<ITicketSwitchProps> = ({
    checked,
    onChange,
}) => {
    const handleChange: ChangeEventHandler<HTMLInputElement> = (event) => {
        onChange(event.currentTarget.checked);
    };

    return (
        <label className={styles.ticketSwitch}>
            <input
                checked={checked}
                onChange={handleChange}
                role='switch'
                type='checkbox'
            />

            <Typography {...INLINE_TEXT_PROPS}>У меня уже есть билет на мероприятие</Typography>
        </label>
    );
};
