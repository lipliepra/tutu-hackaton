import { ROUTING_URLS } from '../../../common/constants/urls';
import { getTripParams } from '../../../modules/dashboard/getTripParams';
import { type IShareTripProps } from '../types';

export const createTripLink = ({
    id,
    fields,
    options,
    invite,
}: IShareTripProps) => {
    // Собираем ссылку заново. В ней нет bookingId, контактов и данных заявки.
    const url = new URL(`${ROUTING_URLS.URL_EVENTS}/${encodeURIComponent(id)}`, window.location.origin);
    const params = {
        ...getTripParams(fields),
        transfer: invite
            ? 1
            : undefined,
        departure: options?.departure,
        returnDeparture: options?.returnDeparture,
        nights: options?.nights,
        hotel: options?.hotel,
        service: options?.service,
    };

    for (const [key, value] of Object.entries(params)) {
        if (value !== undefined) url.searchParams.set(key, String(value));
    }

    return url.href;
};
