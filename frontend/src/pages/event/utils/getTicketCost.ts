import { type IEventSearchItem } from '../../../common/types/events';
import { formatPrice } from '../../../common/utils/formatTravel';

export const getTicketCost = ({
    hasTicket,
    people,
    price,
}: IEventSearchItem) => ({
    label: hasTicket
        ? 'Входной билет уже есть'
        : `Вход · ${people} × ${formatPrice(price)}`,
    amount: formatPrice(hasTicket
        ? 0
        : price * people),
});
