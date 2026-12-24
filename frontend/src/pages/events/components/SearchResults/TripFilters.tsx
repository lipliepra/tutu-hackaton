import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import { INLINE_TEXT_PROPS } from '../../../../common/constants/typography';
import { useActions } from '../../../../common/hooks/useActions';
import { TicketSwitch } from '../../../../modules/dashboard';
import styles from '../../index.module.scss';
import { searchResultsActions } from '../../redux/actions';
import {
    formatSelector,
    ticketSelector,
} from '../../redux/store/selectors';
import { TripFormatButtons } from './TripFormatButtons';

export const TripFilters: FC = () => {
    const format = useSelector(formatSelector);
    const hasTicket = useSelector(ticketSelector);

    const { selectTicket } = useActions(searchResultsActions);

    return (
        <div className={styles.filters}>
            <div
                aria-label='Формат поездки'
                className={styles.formats}
                role='group'
            >
                <Typography {...INLINE_TEXT_PROPS}>Формат поездки</Typography>

                <TripFormatButtons />
            </div>

            <TicketSwitch
                checked={hasTicket}
                onChange={selectTicket}
            />

            {format === 'weekend' && (
                <Typography
                    {...INLINE_TEXT_PROPS}
                    className={styles.hint}
                >
                    Выезд с пятницы по воскресенье, возвращение до конца воскресенья.
                </Typography>
            )}
        </div>
    );
};
