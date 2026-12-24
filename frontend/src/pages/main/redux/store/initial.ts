import { RuntimeStatuses } from '../../../../common/enums/statuses';
import { type IMainRootState } from '../../types';

export const MAIN_DEFAULT_STATE: IMainRootState = {
    featuredEvents: [],
    category: null,
    status: RuntimeStatuses.BeforeInitial,
};
