import { formatPrice } from '../../../common/utils/formatTravel';

export const getBudgetMessage = (budget: number, price: number) => budget === price
    ? 'Точно в пределах бюджета'
    : `В пределах бюджета. Остаётся ${formatPrice(budget - price)}`;
