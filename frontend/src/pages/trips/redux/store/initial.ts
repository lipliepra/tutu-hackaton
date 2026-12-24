import { RuntimeStatuses } from '../../../../common/enums/statuses';
import { type ITripsRootState } from '../../types';

export const TRIPS_DEFAULT_STATE: ITripsRootState = {
    list: [],
    transferRequests: [],
    status: RuntimeStatuses.BeforeInitial,
};
