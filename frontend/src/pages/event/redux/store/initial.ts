import { RuntimeStatuses } from '../../../../common/enums/statuses';
import { type IEventRootState } from '../../types';

export const EVENT_DEFAULT_STATE: IEventRootState = {
    source: null,
    data: null,
    isExplicit: false,
    status: RuntimeStatuses.BeforeInitial,
    contacts: {
        name: '',
        phone: '',
        email: '',
    },
    bookingStatus: RuntimeStatuses.BeforeInitial,
    transferStatus: RuntimeStatuses.BeforeInitial,
};
