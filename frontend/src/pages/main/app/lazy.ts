import { retryLazy } from '../../../common/utils/retryLazy';

export const MainLazy = retryLazy(() => import('./index'));
