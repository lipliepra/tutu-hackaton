import Bus from '../../common/assets/icons/bus.svg';
import Car from '../../common/assets/icons/car.svg';
import Ticket from '../../common/assets/icons/events.svg';
import Hotel from '../../common/assets/icons/hotel.svg';
import Plane from '../../common/assets/icons/plane.svg';

export const TRIP_FORMATS = [
    'На вечер',
    'С ночёвкой',
    'Две ночи',
];

export const CONNECTION_WAIT = 30;

/** Время на вход и выход в минутах для маршрутов без данных площадки. */
export const DEFAULT_ENTRY_MINUTES = 15;
export const DEFAULT_EXIT_MINUTES = 10;

export const FLIGHT_ORIGIN = 'Екатеринбург';

export const DOCUMENT_ICONS = {
    event: Ticket,
    hotel: Hotel,
    bus: Bus,
    flight: Plane,
    transfer: Car,
};
