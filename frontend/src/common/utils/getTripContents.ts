import { type IEventSearchItem } from '../types/events';

export const getTripContents = (trip: IEventSearchItem) => [
    !trip.hasTicket && 'Вход',
    trip.route && 'Дорога туда и обратно',
    trip.route?.stay && 'Отель',
].filter(Boolean).join(' · ') || 'Билет уже есть';
