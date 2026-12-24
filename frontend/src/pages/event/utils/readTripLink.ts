import { type ITripOptions } from '../../../common/types/itinerary';
import { DASHBOARD_INITIAL_STATE } from '../../../modules/dashboard/redux/dashboardSlice';
import {
    DATE_VALUES,
    DATES,
    GROUP_SIZES,
    isDateRangeValid,
} from '../../../modules/dashboard/searchOptions';

const getDateField = (iso: string | null) => iso === null
    ? DATES[0]
    : DATES.find((date) => DATE_VALUES.get(date) === iso);

const isTime = (time: string | null): time is string => Boolean(time && /^\d\d:\d\d$/.test(time));

const getOptionsFromLink = (query: URLSearchParams) => {
    const departure = query.get('departure');
    const nights = query.get('nights');
    const hotel = query.get('hotel');
    const service = query.get('service');

    if (!isTime(departure)) return undefined;
    if (nights === null || !/^[012]$/.test(nights)) return undefined;
    if (hotel === null || !/^\d+$/.test(hotel)) return undefined;

    const options: ITripOptions = {
        departure,
        nights: Number(nights),
        hotel: Number(hotel),
    };

    const returnDeparture = query.get('returnDeparture');

    if (service === 'transfer') options.service = service;
    else if (isTime(returnDeparture)) options.returnDeparture = returnDeparture;

    return options;
};

const isValidBudget = (value: string) => !value || (/^\d+$/.test(value) && Number.isSafeInteger(Number(value)) && Number(value) > 0);

export const readTripLink = (query: URLSearchParams) => {
    // У подтверждённого автобуса могут быть остановки вне списка обычных рейсов.
    const origin = query.get('origin');
    const people = GROUP_SIZES.find((size) => size === query.get('people'));
    const budget = query.get('budget') ?? '';
    const departureFrom = getDateField(query.get('departureFrom'));
    const returnBy = getDateField(query.get('returnBy'));

    if (!origin || !people || !departureFrom || !returnBy || !isValidBudget(budget)) return undefined;
    if (!isDateRangeValid(departureFrom, returnBy)) return undefined;

    return {
        fields: {
            ...DASHBOARD_INITIAL_STATE,
            origin,
            people,
            budget,
            departureFrom,
            returnBy,
            hasTicket: query.get('hasTicket') === 'true',
        },
        options: getOptionsFromLink(query),
        openRequest: query.get('transfer') === '1',
    };
};
