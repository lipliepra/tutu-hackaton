import { Suspense } from 'react';

import { PageLoader } from '../components/PageLoader';
import { type TLazyComponent } from '../utils/retryLazy';

export const WithEntry = <P extends object>(Comp: TLazyComponent<P>) => (props: P) => (
    <Suspense fallback={Comp.isLoaded
        ? null
        : <PageLoader />}
    >
        <Comp {...props} />
    </Suspense>
);
