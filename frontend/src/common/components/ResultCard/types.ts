import { type IEventSearchItem } from '../../types/events';

/** Пропсы карточки в выдаче и в списке оформленных поездок. */
export interface IResultCardProps {
    /** Событие с маршрутом и расчётом стоимости. */
    event: IEventSearchItem;
    /** Идентификатор заказа открывает оформленную поездку с билетами и ваучерами. */
    bookingId?: string;
}
