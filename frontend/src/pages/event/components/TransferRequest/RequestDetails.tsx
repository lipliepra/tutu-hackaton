import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import {
    INLINE_TEXT_PROPS,
    PARAGRAPH_TEXT_PROPS,
} from '../../../../common/constants/typography';
import { RuntimeStatuses } from '../../../../common/enums/statuses';
import { useActions } from '../../../../common/hooks/useActions';
import { useParamsSelector } from '../../../../common/hooks/useParamSelector';
import {
    formatDateTime,
    formatDuration,
} from '../../../../common/utils/formatTravel';
import styles from '../../index.module.scss';
import { transferActions } from '../../redux/actions';
import {
    checkingTransferSelector,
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

    const checking = useSelector(checkingTransferSelector);
    const { verifyTransfer } = useActions(transferActions);

    if (!route) return null;

    if (checking) {
        return error
            ? (
                <button
                    className={styles.toggle}
                    onClick={verifyTransfer}
                    type='button'
                >
                    Не удалось проверить заявку. Проверить ещё раз
                </button>
            )
            : <Typography {...PARAGRAPH_TEXT_PROPS}>Проверяем статус заявки…</Typography>;
    }

    return (
        <div>
            {route.myRequest
                ? <SubmittedRequest />
                : <TransferForm />}

            {error && (
                <p role='alert'>
                    <Typography {...INLINE_TEXT_PROPS}>
                        {route.myRequest
                            ? 'Не удалось отозвать заявку.'
                            : 'Не удалось отправить. Повторить попытку можно в форме.'}
                    </Typography>
                </p>
            )}

            {selected && (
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
