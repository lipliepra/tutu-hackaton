import {
    differenceInCalendarDays,
    parseISO,
} from 'date-fns';

import { type IItinerary } from '../../../common/types/itinerary';

export const getSummaryTitle = (route: IItinerary, eventDate: string) => {
    if (!route.options.nights) return 'Можно остаться до конца и вернуться без ночёвки';

    const arrival = parseISO(route.homeAt);
    const days = differenceInCalendarDays(arrival, parseISO(eventDate));

    if (days === 1 && arrival.getHours() < 12) return 'Можно остаться до конца и вернуться утром';

    if (days === 1) return 'Вернуться можно на следующий день';

    if (days === 2) return 'Вернуться можно через два дня';

    return 'Можно остаться до конца и вернуться с ночёвкой';
};
