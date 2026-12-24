import { type IEventSearchItem } from './events';
import { type IReturnTiming } from './itinerary';

/** Оформленная поездка с расчётом на момент бронирования. */
export interface IBooking {
    /** Идентификатор для открытия конкретного заказа и его документов. */
    bookingId: string;
    /** Событие и выбранный маршрут. */
    trip: IEventSearchItem;
    /** Ограничение на стоимость для всей группы в рублях. */
    budget: number | null;
}

/** Параметры заявки пользователя на трансфер в обе стороны. */
export interface ITransferRequest {
    city: string;
    people: number;
}

/** Условия и маршрут трансфера с текущей заявкой пользователя. */
export interface IGroupTransfer {
    status: 'collecting' | 'confirmed' | 'declined';
    price: number | null;
    /** Условия сбора. Тариф за одного пассажира в обе стороны, срок по времени площадки. */
    minPassengers: number;
    estimatedPrice: number;
    decisionBy: string;
    timing: IReturnTiming;
    atVenue: string;
    fromVenue: string;
    stops: Array<{
        city: string;
        duration: number;
        passengers: number;
        pickupAt: string;
        homeAt: string;
    }>;
    myRequest: ITransferRequest | null;
}
