import { type IGroupTransfer } from '../../../common/types/trips';

const plural = new Intl.PluralRules('ru');

// Время решения для текущих трансферов указано по Екатеринбургу.
export const getTransferProgress = (route: IGroupTransfer, total: number, now: number) => {
    const deadline = route.decisionBy?.length <= 19
        ? `${route.decisionBy}+05:00`
        : route.decisionBy;

    if (Date.parse(deadline) <= now) return 'Решение ещё не получено';

    const left = Math.max(0, route.minPassengers - total);

    if (!left) return 'Ждём решения перевозчика';

    const form = plural.select(left);

    if (form === 'one') return `Остался ${left} пассажир до минимального числа`;

    return `Осталось ${left} ${form === 'few'
        ? 'пассажира'
        : 'пассажиров'} до минимального числа`;
};
