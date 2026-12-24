import { formatPrice } from '../../../common/utils/formatTravel';
import { DATE_VALUES } from '../constants';
import { type TSearchFields } from '../types';

export const getConditions = ({
    departureFrom,
    returnBy,
    budget,
}: TSearchFields) => [
    DATE_VALUES.has(departureFrom) && `Выезд с ${departureFrom}`,
    DATE_VALUES.has(returnBy) && `Возвращение до ${returnBy}`,
    budget && `Бюджет ${formatPrice(Number(budget))}`,
].filter(Boolean).join(' · ');
