import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import {
    HEADING_3_PROPS,
    PARAGRAPH_TEXT_PROPS,
} from '../../../../common/constants/typography';
import { RuntimeStatuses } from '../../../../common/enums/statuses';
import { useActions } from '../../../../common/hooks/useActions';
import { useParamsSelector } from '../../../../common/hooks/useParamSelector';
import { formatPassengerCount } from '../../../../common/utils/formatTravel';
import styles from '../../index.module.scss';
import { transferActions } from '../../redux/actions';
import {
    groupTransferSelector,
    transferStatusSelector,
    transferTotalSelector,
} from '../../redux/store/selectors';

export const SubmittedRequest: FC = () => {
    const route = useSelector(groupTransferSelector);
    const total = useSelector(transferTotalSelector);
    const pending = useParamsSelector(transferStatusSelector, RuntimeStatuses.Loading);

    const { cancelTransfer } = useActions(transferActions);

    if (!route?.myRequest) return null;

    const request = route.myRequest;
    const collecting = route.status === 'collecting';

    return (
        <div className={styles.transferConfirmed}>
            <div role='status'>
                <Typography {...HEADING_3_PROPS}>
                    {collecting
                        ? 'Заявка принята'
                        : 'Моя заявка'}
                </Typography>

                {collecting && (
                    <Typography {...PARAGRAPH_TEXT_PROPS}>
                        {`Вместе с вами в поездке заинтересованы ${formatPassengerCount(total)}. Если перевозчик подтвердит рейс, сообщим вам время и цену. Решение о покупке за вами.`}
                    </Typography>
                )}

                <Typography {...PARAGRAPH_TEXT_PROPS}>
                    {`${request.city} · ${formatPassengerCount(request.people)} · туда и обратно`}
                </Typography>

                <Typography {...PARAGRAPH_TEXT_PROPS}>
                    Следите за статусом заявки в разделе «Мои поездки».
                </Typography>
            </div>

            <button
                className={styles.cancel}
                disabled={pending}
                onClick={cancelTransfer}
                type='button'
            >
                Отозвать заявку
            </button>
        </div>
    );
};
