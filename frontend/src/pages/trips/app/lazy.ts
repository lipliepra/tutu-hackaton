import { retryLazy } from '../../../common/utils/retryLazy';

export const TripsLazy = retryLazy(() => import('./index'));
