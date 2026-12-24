import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import {
    INLINE_TEXT_PROPS,
    PARAGRAPH_TEXT_PROPS,
} from '../../../../common/constants/typography';
import { RuntimeStatuses } from '../../../../common/enums/statuses';
import { useParamsSelector } from '../../../../common/hooks/useParamSelector';
import {
    formatDateTime,
    formatDuration,
} from '../../../../common/utils/formatTravel';
import styles from '../../index.module.scss';
import {
    groupTransferSelector,
    transferStatusSelector,
    transferStopSelector,
} from '../../redux/store/selectors';
import { SubmittedRequest } from './SubmittedRequest';
import { TransferForm } from './TransferForm';

export const RequestDetails: FC = () => {
    const route = useSelector(groupTransferSelector);
    const selected = useSelector(transferStopSelector);
    const error = useParamsSelector(transferStatusSelector, RuntimeStatuses.Error);

    if (!route || !selected) return null;

    return (
        <div>
            {route.myRequest
                ? <SubmittedRequest />
                : <TransferForm />}

            {error && (
                <p role='alert'>
                    <Typography {...INLINE_TEXT_PROPS}>
                        Не удалось изменить заявку. Попробуйте ещё раз.
                    </Typography>
                </p>
            )}

            {route.status !== 'declined' && (
                <Typography
                    {...PARAGRAPH_TEXT_PROPS}
                    className={styles.times}
                >
                    {`Выезд ${formatDateTime(selected.pickupAt)} · В пути ${formatDuration(selected.duration)} · В городе ${formatDateTime(selected.homeAt)}`}
                </Typography>
            )}
        </div>
    );
};
