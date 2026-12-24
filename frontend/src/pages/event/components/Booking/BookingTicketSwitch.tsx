import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { useActions } from '../../../../common/hooks/useActions';
import { TicketSwitch } from '../../../../modules/dashboard';
import { plannerActions } from '../../redux/actions';
import { tripFieldsSelector } from '../../redux/store/selectors';

export const BookingTicketSwitch: FC = () => {
    const { hasTicket } = useSelector(tripFieldsSelector);

    const { changeTicket } = useActions(plannerActions);

    return (
        <TicketSwitch
            checked={hasTicket}
            onChange={changeTicket}
        />
    );
};
