import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { useActions } from '../../../../common/hooks/useActions';
import { dashboardActions } from '../../redux/actions';
import { hasTicketSelector } from '../../redux/store/selectors';
import { TicketSwitch } from '../TicketSwitch';

export const TripTicketSwitch: FC = () => {
    const hasTicket = useSelector(hasTicketSelector);

    const { changeTripTicket } = useActions(dashboardActions);

    return (
        <TicketSwitch
            checked={hasTicket}
            onChange={changeTripTicket}
        />
    );
};
