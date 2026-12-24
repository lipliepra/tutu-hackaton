import { RuntimeStatuses } from '../../../../common/enums/statuses';
import { type IEventsRootState } from '../../types';

export const EVENTS_DEFAULT_STATE: IEventsRootState = {
    status: RuntimeStatuses.BeforeInitial,
    category: null,
    list: [],
};
