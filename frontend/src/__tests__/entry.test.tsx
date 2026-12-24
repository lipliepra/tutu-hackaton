import { isValidElement } from 'react';

const {
    createRoot,
    render,
} = vi.hoisted(() => {
    const renderApp = vi.fn();

    return {
        createRoot: vi.fn(() => ({ render: renderApp })),
        render: renderApp,
    };
});

vi.mock('react-dom/client', () => ({ createRoot }));

beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
});

afterEach(() => {
    document.body.replaceChildren();
});

test('Запускает приложение в корневом элементе', async () => {
    const root = document.createElement('div');
    root.id = 'root';
    document.body.append(root);
    await import('../index');
    expect(createRoot).toHaveBeenCalledWith(root);
    expect(isValidElement(render.mock.calls[0][0])).toBe(true);
});

test('Пропускает запуск на странице без контейнера приложения', async () => {
    await import('../index');
    expect(createRoot).not.toHaveBeenCalled();
});
