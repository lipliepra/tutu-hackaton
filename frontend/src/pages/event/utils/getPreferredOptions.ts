import {
    type IEventResult,
    type TPlanParams,
} from '../types';

const getCheapestFormat = (data: IEventResult) => {
    const [best] = (data.choices?.formats ?? [])
        .filter((item) => !item.issue && item.options && !item.options.service)
        .sort((a, b) => Number(a.totalPrice) - Number(b.totalPrice)
            || String(a.homeAt).localeCompare(String(b.homeAt)));

    return best;
};

const shouldChooseFormat = (params?: TPlanParams) => (
    Boolean(params && params.nights === undefined && !params.service));

/** Выбираем минимальный итог среди доступных регулярных вариантов. */
export const getPreferredOptions = (data: IEventResult, params?: TPlanParams) => {
    if (!shouldChooseFormat(params)) return undefined;

    const route = data.plan?.route;
    const best = getCheapestFormat(data);

    if (!best || !route) return undefined;

    if (route.options.nights === best.nights && !route.options.service
        && best.totalPrice === data.plan?.totalPrice && best.homeAt === route.homeAt) return undefined;

    return best.options;
};
