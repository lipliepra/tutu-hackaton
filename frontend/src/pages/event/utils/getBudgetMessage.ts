import { formatPrice } from '../../../common/utils/formatTravel';

export const getBudgetMessage = (budget: number, price: number) => {
    if (price > budget) return `Превышение на ${formatPrice(price - budget)}`;

    if (budget === price) return 'В пределах бюджета';

    return `В пределах бюджета. Остаётся ${formatPrice(budget - price)}`;
};
