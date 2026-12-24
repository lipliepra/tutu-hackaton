import {
    type FC,
    type SubmitEventHandler,
} from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import { INLINE_TEXT_PROPS } from '../../../../common/constants/typography';
import { RuntimeStatuses } from '../../../../common/enums/statuses';
import { useActions } from '../../../../common/hooks/useActions';
import { useParamsSelector } from '../../../../common/hooks/useParamSelector';
import styles from '../../index.module.scss';
import { transferActions } from '../../redux/actions';
import {
    groupTransferSelector,
    isEventBusySelector,
    transferPeopleSelector,
    transferRestrictionSelector,
    transferStatusSelector,
    transferStopSelector,
} from '../../redux/store/selectors';

export const TransferForm: FC = () => {
    const route = useSelector(groupTransferSelector);
    const selected = useSelector(transferStopSelector);
    const count = useSelector(transferPeopleSelector);
    const pending = useSelector(isEventBusySelector);

    const {
        requestTransfer,
        setTransferCity,
        setTransferPeople,
    } = useActions(transferActions);

    const handleSubmit: SubmitEventHandler<HTMLFormElement> = (event) => {
        event.preventDefault();

        requestTransfer();
    };

    const restriction = useSelector(transferRestrictionSelector);
    const failed = useParamsSelector(transferStatusSelector, RuntimeStatuses.Error);

    if (route?.status !== 'collecting') return null;

    return (
        <form
            aria-label='Заявка на трансфер'
            className={styles.transferForm}
            onSubmit={handleSubmit}
        >
            <label>
                <Typography {...INLINE_TEXT_PROPS}>Место посадки</Typography>

                <select
                    disabled={pending}
                    onChange={(event) => { setTransferCity(event.target.value); }}
                    value={selected?.city ?? ''}
                    required
                >
                    <option
                        value=''
                        disabled
                    >
                        Выберите место посадки
                    </option>

                    {route.stops.map((stop) => <option key={stop.city}>{stop.city}</option>)}
                </select>
            </label>

            <label>
                <Typography {...INLINE_TEXT_PROPS}>Пассажиры</Typography>

                <input
                    disabled={pending}
                    min={1}
                    onChange={(event) => { setTransferPeople(event.target.value); }}
                    step={1}
                    type='number'
                    value={count}
                    required
                />
            </label>

            <button
                className={styles.submit}
                disabled={pending || !selected || Boolean(restriction)}
                type='submit'
            >
                {failed
                    ? 'Повторить'
                    : `Отправить заявку на ${count} ${count === '1'
                        ? 'человека'
                        : 'человек'}`}
            </button>
        </form>
    );
};
