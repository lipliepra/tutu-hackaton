import { parseISO } from 'date-fns';

import {
    dateFormat,
    priceFormat,
} from '../constants/formats';

export const formatPrice = (value: number) => `${priceFormat.format(value)} ₽`;

const plural = new Intl.PluralRules('ru');

export const formatPassengerCount = (count: number) => plural.select(count) === 'few'
    ? `${count} человека`
    : `${count} человек`;

export const formatDateTime = (value: string) => `${dateFormat.format(parseISO(value))}, ${value.slice(11)}`;

export const formatDecisionDeadline = (date?: string) => date
    ? `Решение до ${formatDateTime(date)}`
    : 'Срок решения уточняется';

export const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes} мин`;

    const rest = minutes % 60;

    return rest
        ? `${Math.floor(minutes / 60)} ч ${rest} мин`
        : `${minutes / 60} ч`;
};

export const formatNightCount = (nights: number) => nights === 1
    ? '1 ночь'
    : '2 ночи';
