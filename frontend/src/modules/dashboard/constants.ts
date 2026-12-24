import {
    addDays,
    format,
} from 'date-fns';

import Assistant from '../../common/assets/icons/assistant.svg';
import Bus from '../../common/assets/icons/bus.svg';
import Car from '../../common/assets/icons/car.svg';
import Ticket from '../../common/assets/icons/events.svg';
import Hotel from '../../common/assets/icons/hotel.svg';
import Plane from '../../common/assets/icons/plane.svg';
import Suburban from '../../common/assets/icons/suburban.svg';
import Tours from '../../common/assets/icons/tours.svg';
import Train from '../../common/assets/icons/train.svg';
import { DESTINATION_CITIES } from '../../common/constants/cities';
import { dateFormat } from '../../common/constants/formats';
import { type IServiceTabProps } from './types';

export const DASHBOARD_SERVICES: Array<IServiceTabProps> = [
    {
        label: 'Отели',
        icon: Hotel,
    },
    {
        label: 'Авиабилеты',
        icon: Plane,
    },
    {
        label: 'Ж/д билеты',
        icon: Train,
    },
    {
        label: 'Автобусы',
        icon: Bus,
    },
    {
        label: 'Электрички',
        icon: Suburban,
    },
    {
        label: 'Туры',
        icon: Tours,
    },
    {
        label: 'События',
        icon: Ticket,
        selected: true,
        badge: 'Новое',
    },
    {
        label: 'Аренда авто',
        icon: Car,
    },
    {
        label: 'Кэп',
        icon: Assistant,
    },
];

export const ORIGINS = [
    'Нижний Тагил',
    'Невьянск',
    'Екатеринбург',
];

export const DESTINATIONS = [
    'Куда угодно',
    ...DESTINATION_CITIES,
];

// Начало календаря совпадает с датой отсчёта в API.
const CALENDAR_START = new Date(2026, 11, 23);

export const DATE_VALUES = new Map(Array.from({ length: 22 }, (_, index) => {
    const date = addDays(CALENDAR_START, index);

    return [
        dateFormat.format(date),
        format(date, 'yyyy-MM-dd'),
    ] as const;
}));

export const DATES = [
    'Любая',
    ...DATE_VALUES.keys(),
];

export const DATE_LABELS = {
    departureFrom: 'Выехать не раньше',
    returnBy: 'Вернуться до',
};

export const GROUP_SIZES = Array.from({ length: 12 }, (_, index) => String(index + 1));
