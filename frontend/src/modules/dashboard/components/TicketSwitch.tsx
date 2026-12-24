import {
    type ChangeEventHandler,
    type FC,
} from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../common/components/Typography';
import { INLINE_TEXT_PROPS } from '../../../common/constants/typography';
import styles from '../index.module.scss';
import { searchFieldsSelector } from '../redux/store/selectors';
import { type ITicketSwitchProps } from '../types';

export const TicketSwitch: FC<ITicketSwitchProps> = ({
    checked,
    onChange,
}) => {
    const { people } = useSelector(searchFieldsSelector);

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

            <Typography {...INLINE_TEXT_PROPS}>
                {Number(people) > 1
                    ? 'Билеты уже есть у всех'
                    : 'У меня уже есть билет на мероприятие'}
            </Typography>
        </label>
    );
};
