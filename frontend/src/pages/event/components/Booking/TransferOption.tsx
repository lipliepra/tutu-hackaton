import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { useActions } from '../../../../common/hooks/useActions';
import {
    formatDecisionDeadline,
    formatPrice,
} from '../../../../common/utils/formatTravel';
import { plannerActions } from '../../redux/actions';
import {
    groupTransferSelector,
    isRequestSelectedSelector,
    isTransferAvailableSelector,
    transferArrivalSelector,
    transferPeopleSelector,
    transferPriceSelector,
    transferRestrictionSelector,
    transferScheduleSelector,
    transferTotalSelector,
    tripFieldsSelector,
} from '../../redux/store/selectors';

export const TransferOption: FC = () => {
    const route = useSelector(groupTransferSelector);
    const available = useSelector(isTransferAvailableSelector);
    const arrival = useSelector(transferArrivalSelector);
    const people = useSelector(transferPeopleSelector);
    const price = useSelector(transferPriceSelector);
    const restriction = useSelector(transferRestrictionSelector);
    const fields = useSelector(tripFieldsSelector);
    const schedule = useSelector(transferScheduleSelector);
    const total = useSelector(transferTotalSelector);

    const selected = useSelector(isRequestSelectedSelector);
    const { setSelection } = useActions(plannerActions);

    if (!available || !route || route.status === 'confirmed') return null;

    if (route.status === 'declined') {
        return (
            <button
                type='button'
                disabled
            >
                <strong>Трансфер</strong>

                <span>Перевозчик отказал. Выберите другой вариант.</span>
            </button>
        );
    }

    const selectTransfer = () => { setSelection('transfer'); };

    return (
        <button
            aria-pressed={selected}
            disabled={Boolean(restriction)}
            onClick={selectTransfer}
            type='button'
        >
            <strong>Трансфер</strong>

            <b>
                {price === null
                    ? 'Цена уточняется'
                    : `≈ ${formatPrice(price)} за ${people} чел.`}
            </b>

            <span>
                {fields.hasTicket
                    ? 'Туда и обратно · билеты уже есть'
                    : 'Туда и обратно + вход'}
            </span>

            <span>{schedule}</span>

            <span>{arrival}</span>

            <span>{`${total} из ${route.minPassengers} пассажиров · ${formatDecisionDeadline(route.decisionBy)}`}</span>

            <span>Рейс не подтверждён · Заявка без оплаты</span>

            <span>
                {route.myRequest
                    ? 'Моя заявка'
                    : 'Выбрать трансфер'}
            </span>
        </button>
    );
};
