import { MemoryRouter } from 'react-router';
import {
    fireEvent,
    render,
    screen,
    within,
} from '@testing-library/react';

import { type CFC } from '../../common/types/common';
import { Layout } from '../../modules/layout/app';
import { Events } from '../../pages/events/entry';
import { Main } from '../../pages/main/entry';
import { NavigationWrapper } from '../../wrappers/NavigationWrapper';
import { App } from '../index';
import {
    APP_ROUTES,
    EVENTS_PAGE_TEST_ID,
    LAYOUT_TEST_ID,
    MAIN_PAGE_TEST_ID,
    NOTHING_FOUND_TITLE,
    UNMATCHED_PATHS,
} from './stubs';

vi.mock('../../modules/layout/app', () => ({ Layout: vi.fn<CFC>(({ children }) => <div data-test-id={LAYOUT_TEST_ID}>{children}</div>) }));

vi.mock('../../pages/main/entry', () => ({ Main: vi.fn(() => <div data-test-id={MAIN_PAGE_TEST_ID} />) }));

vi.mock('../../pages/events/entry', () => ({ Events: vi.fn(() => <div data-test-id={EVENTS_PAGE_TEST_ID} />) }));

const renderApp = (path: string) => render(
    <MemoryRouter initialEntries={[path]}>
        <NavigationWrapper>
            <App />
        </NavigationWrapper>
    </MemoryRouter>,
);

const suspend = (): never => { throw new Promise<never>(() => {}); };

describe('Тесты на маршрутизацию App', () => {
    afterEach(() => {
        vi.resetAllMocks();
    });

    test.each(APP_ROUTES)('Отображает нужную страницу внутри Layout для $path', ({
        path,
        page,
    }) => {
        renderApp(path);

        const layout = within(screen.getByTestId(LAYOUT_TEST_ID));

        expect(layout.getByTestId(page)).toBeInTheDocument();
        expect(screen.queryByRole('heading', { name: NOTHING_FOUND_TITLE })).not.toBeInTheDocument();
        expect(screen.queryByRole('status')).not.toBeInTheDocument();
    });

    test.each(UNMATCHED_PATHS)('Отображает страницу 404 внутри Layout для %s', (path) => {
        renderApp(path);

        const layout = within(screen.getByTestId(LAYOUT_TEST_ID));

        expect(layout.getByRole('heading', { name: NOTHING_FOUND_TITLE })).toBeVisible();
        expect(screen.queryByTestId(MAIN_PAGE_TEST_ID)).not.toBeInTheDocument();
        expect(screen.queryByTestId(EVENTS_PAGE_TEST_ID)).not.toBeInTheDocument();
    });

    test('Кнопка на странице 404 возвращает на главную', async () => {
        renderApp('/unknown-route');

        fireEvent.click(screen.getByRole('button', { name: 'Вернуться на главную' }));

        expect(await screen.findByTestId(MAIN_PAGE_TEST_ID)).toBeInTheDocument();
        expect(screen.queryByRole('heading', { name: NOTHING_FOUND_TITLE })).not.toBeInTheDocument();
    });

    test('Показывает общий загрузчик, пока загружается Layout', () => {
        vi.mocked(Layout).mockImplementation(suspend);

        renderApp('/');

        expect(screen.getByRole('status')).toHaveTextContent(/^Загрузка$/);
        expect(screen.queryByTestId(LAYOUT_TEST_ID)).not.toBeInTheDocument();
    });

    test.each(APP_ROUTES)('Сохраняет Layout и показывает один загрузчик для $path', ({
        path,
        page,
    }) => {
        vi.mocked(page === MAIN_PAGE_TEST_ID
            ? Main
            : Events).mockImplementation(suspend);

        renderApp(path);

        const loader = screen.getByRole('status');

        expect(loader).toHaveTextContent(/^Загрузка$/);
        expect(screen.getByTestId(LAYOUT_TEST_ID)).toContainElement(loader);
        expect(screen.queryByTestId(page)).not.toBeInTheDocument();
    });
});
