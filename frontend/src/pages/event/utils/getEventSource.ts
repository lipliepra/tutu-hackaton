import { ROUTING_URLS } from '../../../common/constants/urls';
import { type ITransferRequest } from '../../../common/types/trips';
import { DASHBOARD_INITIAL_STATE } from '../../../modules/dashboard/redux/dashboardSlice';
import { GROUP_SIZES } from '../../../modules/dashboard/searchOptions';
import { readTripLink } from './readTripLink';
import {
    type IEventSource,
    type ISourceParams,
} from '../types';

const getTransferFields = ({
    city,
    people,
}: ITransferRequest) => ({
    ...DASHBOARD_INITIAL_STATE,
    origin: city,
    // Заявка может включать больше мест, чем допускает форма бронирования.
    people: GROUP_SIZES.find((size) => size === String(people)) ?? DASHBOARD_INITIAL_STATE.people,
});

export const getEventSource = ({
    id,
    search,
    state,
    selection,
}: ISourceParams): IEventSource => {
    const query = new URLSearchParams(search);
    const bookingId = query.get('bookingId');
    const {
        fromSearch,
        transferRequest,
        suggestedOrigin,
        fromFeatured,
    } = state ?? {};

    if (bookingId !== null) {
        return {
            id,
            bookingId,
            backTo: ROUTING_URLS.URL_TRIPS,
            label: 'Мои поездки',
        };
    }

    const defaults = {
        id,
        bookingId,
        backTo: ROUTING_URLS.URL_MAIN,
        label: 'На главную',
        suggestedOrigin,
    };

    if (search) {
        return {
            ...defaults,
            ...readTripLink(query),
        };
    }

    if (transferRequest) {
        return {
            id,
            bookingId,
            fields: getTransferFields(transferRequest),
            openRequest: true,
            backTo: ROUTING_URLS.URL_TRIPS,
            label: 'Мои поездки',
        };
    }

    if (fromSearch && selection) {
        return {
            id,
            bookingId,
            ...selection,
            backTo: ROUTING_URLS.URL_EVENTS,
            label: 'К результатам поиска',
        };
    }

    return {
        ...defaults,
        auto: !fromFeatured,
    };
};
