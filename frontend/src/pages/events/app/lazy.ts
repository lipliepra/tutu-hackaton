import { retryLazy } from '../../../common/utils/retryLazy';

export const EventsLazy = retryLazy(() => import('./index'));
