import { retryLazy } from '../../../common/utils/retryLazy';

export const EventLazy = retryLazy(() => import('./index'));
