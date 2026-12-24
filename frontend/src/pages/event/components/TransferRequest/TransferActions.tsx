import {
    type FC,
    useState,
} from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import { INLINE_TEXT_PROPS } from '../../../../common/constants/typography';
import { DASHBOARD_INITIAL_STATE } from '../../../../modules/dashboard/redux/dashboardSlice';
import styles from '../../index.module.scss';
import {
    eventSelector,
    transferStopSelector,
} from '../../redux/store/selectors';
import { ShareTrip } from '../Booking/ShareTrip';

export const TransferActions: FC = () => {
    const event = useSelector(eventSelector);
    const selected = useSelector(transferStopSelector);

    const [showNotice, setShowNotice] = useState(false);

    if (!event || !selected) return null;

    const { city } = selected;

    const fields = {
        ...DASHBOARD_INITIAL_STATE,
        origin: city,
    };

    return (
        <div className={styles.actions}>
            <ShareTrip
                fields={fields}
                id={event.id}
                key={city}
                invite
            />

            <button
                aria-expanded={showNotice}
                className={styles.cancel}
                onClick={() => { setShowNotice(!showNotice); }}
                type='button'
            >
                Познакомиться с попутчиками
            </button>

            {showNotice && (
                <p role='status'>
                    <Typography {...INLINE_TEXT_PROPS}>
                        Чат попутчиков пока недоступен. Вы можете пригласить друзей по ссылке на этот трансфер.
                    </Typography>
                </p>
            )}
        </div>
    );
};
