import { type TNullable } from '../types/common';
import {
    type IFeaturedEvent,
    type TCategory,
} from '../types/events';

/** Сохраняет порядок выдачи и все данные карточек при выборе категории. */
export const filterEventsByCategory = <T extends IFeaturedEvent>(events: Array<T>, category: TNullable<TCategory>) => (
    category
        ? events.filter((event) => event.category === category)
        : events
);
