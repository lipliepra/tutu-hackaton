import { RuntimeStatuses } from '../../../../common/enums/statuses';
import { type IState } from '../../types';

export const tripsStatusSelector = (state: IState, status: RuntimeStatuses) => state.trips.status === status;

export const bookingsSelector = (state: IState) => state.trips.list;
export const hasBookingsSelector = (state: IState) => bookingsSelector(state).length > 0;
export const transferRequestsSelector = (state: IState) => state.trips.transferRequests;
export const hasTransferRequestsSelector = (state: IState) => transferRequestsSelector(state).length > 0;

const isEmpty = (state: IState) => !hasBookingsSelector(state) && !hasTransferRequestsSelector(state);

export const isTripsLoadingSelector = (state: IState) => (
    tripsStatusSelector(state, RuntimeStatuses.BeforeInitial)
    || (tripsStatusSelector(state, RuntimeStatuses.Loading) && isEmpty(state)));

export const isShowNothingFoundSelector = (state: IState) => (
    tripsStatusSelector(state, RuntimeStatuses.Ready) && isEmpty(state));
