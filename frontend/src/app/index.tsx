import { Suspense } from 'react';
import {
    Route,
    Routes,
} from 'react-router';

import { PageLoader } from '../common/components/PageLoader';
import { registerRoutePrefetch } from '../common/utils/routePrefetch';
import { ROUTING_URLS } from '../common/constants/urls';
import { Layout } from '../modules/layout/app';
import { NothingFoundPage } from '../common/pages/NothingFoundPage';
import { EventLazy } from '../pages/event/app/lazy';
import { Event } from '../pages/event/entry';
import { EventsLazy } from '../pages/events/app/lazy';
import { Events } from '../pages/events/entry';
import { Main } from '../pages/main/entry';
import { TripsLazy } from '../pages/trips/app/lazy';
import { Trips } from '../pages/trips/entry';

registerRoutePrefetch(ROUTING_URLS.URL_EVENTS, EventsLazy.prefetch);
registerRoutePrefetch(ROUTING_URLS.URL_TRIPS, TripsLazy.prefetch);
registerRoutePrefetch(ROUTING_URLS.URL_EVENT, () => Promise.all([
    EventsLazy.prefetch(),
    EventLazy.prefetch(),
]));

export const App = () => (
    <Suspense fallback={<PageLoader />}>
        <Layout>
            <Suspense fallback={<PageLoader />}>
                <Routes>
                    <Route
                        element={<Main />}
                        path='/'
                    />

                    <Route
                        element={<Trips />}
                        path={ROUTING_URLS.URL_TRIPS}
                    />

                    <Route
                        element={<Events />}
                        path={ROUTING_URLS.URL_EVENTS}
                    >
                        <Route
                            element={<Event />}
                            path={ROUTING_URLS.URL_EVENT}
                        />
                    </Route>

                    <Route
                        element={<NothingFoundPage />}
                        path='*'
                    />
                </Routes>
            </Suspense>
        </Layout>
    </Suspense>
);
