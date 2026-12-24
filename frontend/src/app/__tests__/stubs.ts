export const LAYOUT_TEST_ID = 'layout';
export const MAIN_PAGE_TEST_ID = 'mainPage';
export const EVENTS_PAGE_TEST_ID = 'eventsPage';
export const NOTHING_FOUND_TITLE = 'Страница не найдена...';

export const APP_ROUTES = [
    {
        path: '/',
        page: MAIN_PAGE_TEST_ID,
    },
    {
        path: '/events',
        page: EVENTS_PAGE_TEST_ID,
    },
    {
        path: '/events/42',
        page: EVENTS_PAGE_TEST_ID,
    },
];

export const UNMATCHED_PATHS = [
    '/unknown-route',
    '/events/unknown/details',
];
