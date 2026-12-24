import { type ITripOptions } from '../../../common/types/itinerary';
import { getTransferRestriction } from './getTransferRestriction';
import {
    type IEventResult,
    type IEventRootState,
} from '../types';

const matchesOptions = (before: Partial<ITripOptions>, after: ITripOptions) => before.service === after.service
    && before.nights === after.nights
    && (before.hotel === undefined || before.hotel === after.hotel)
    && (!before.departure || before.departure === after.departure)
    && (!before.returnDeparture || before.returnDeparture === after.returnDeparture);

const isTransferMissing = (state: IEventRootState, result: IEventResult) => {
    const {
        params,
        transferCity,
    } = state;

    const transfer = result.groupTransfer;

    if (!transfer) return true;
    if (transfer.myRequest) return false;
    if (transfer.status !== 'collecting' || !params) return true;

    const stop = transfer.stops.find((item) => item.city === (transferCity ?? params.origin));

    if (!stop) return Boolean(transferCity);

    return Boolean(getTransferRestriction(stop, params));
};

export const getMissingSelection = (state: IEventRootState, result: IEventResult) => {
    if (state.selection === 'transfer') return isTransferMissing(state, result);

    const requested = state.params;
    const returned = result.plan?.route?.options;

    if (!requested || requested.nights === undefined || !returned) return false;

    return !matchesOptions(requested, returned);
};
