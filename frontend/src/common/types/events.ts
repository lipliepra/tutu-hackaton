import { type TNullable } from './common';
import { type IItinerary } from './itinerary';
import { type CATEGORIES } from '../constants/categories';
import { type DESTINATION_CITIES } from '../constants/cities';

/** Ключ категории события в справочнике CATEGORIES. */
export type TCategory = keyof typeof CATEGORIES;

/** Город проведения события из списка направлений без пункта «Куда угодно». */
type TDestinationCity = typeof DESTINATION_CITIES[number];

/** Сеанс события в подборке на главной странице. */
export interface IFeaturedEvent {
    id: string;
    title: string;
    category: TCategory;
    sport?: string;
    /** Предложенный город выезда для первой поездки из подборки. */
    suggestedOrigin?: string;
    city: TDestinationCity;
    venue: string;
    date: string;
    time: string;
    endTime: string;
    /** Стоимость входного билета на одного человека в рублях. */
    price: number;
    oldPrice?: number;
    /** URL обложки события, абсолютный или от корня сайта. */
    imageUrl: string;
}

/** Событие в поисковой выдаче с расчётом поездки для выбранной группы. */
export interface IEventSearchItem extends IFeaturedEvent {
    origin: string;
    /** Дата прибытия обратно в город отправления. */
    returnDate: string;
    people: number;
    /** Стоимость дороги в обе стороны на одного человека в рублях. */
    transportPrice: number;
    /** Входные билеты уже куплены для всей группы и исключены из суммы заказа. */
    hasTicket?: boolean;
    /** Стоимость всех ночей на одного человека в рублях. */
    accommodationPrice: number;
    /** Маршрут поездки. Для события в своём городе равен null. */
    route: TNullable<IItinerary>;
    /** Итог за всю группу с учётом билетов, дороги и проживания в рублях. */
    totalPrice: number;
}
