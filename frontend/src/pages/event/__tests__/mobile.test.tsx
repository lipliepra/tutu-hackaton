import {
    act,
    screen,
} from '@testing-library/react';

import { concert } from '../../../common/tests/fixtures';
import {
    click,
    mockApi,
    prepareEvent,
    renderWithStore,
    response,
} from '../../../common/tests/store';
import { EventPlanner } from '../components/EventPlanner';
import { MobileTotal } from '../components/MobileTotal';
import { setPlanParams } from '../redux/reducers';

const watchTotal = () => {
    const observe = vi.fn();
    const disconnect = vi.fn();
    type TNotify = (entries: Array<{ isIntersecting: boolean }>) => void;
    let notify: TNotify;

    class TestObserver {
        observe = observe;
        disconnect = disconnect;

        constructor(callback: TNotify) {
            notify = callback;
        }
    }

    vi.stubGlobal('IntersectionObserver', TestObserver);

    return {
        observe,
        disconnect,
        change: (isIntersecting: boolean) => {
            act(() => {
                notify([{ isIntersecting }]);
            });
        },
    };
};

test('Мобильная панель скрывается при появлении итога на экране и открытии клавиатуры', () => {
    const viewport = Object.assign(new EventTarget(), { height: window.innerHeight });
    vi.stubGlobal('visualViewport', viewport);
    const {
        observe,
        disconnect,
        change,
    } = watchTotal();

    const { unmount } = renderWithStore(
        <div>
            <div id='trip-total' />

            <MobileTotal />
        </div>,
        prepareEvent(),
    );

    const checkout = () => screen.queryByRole('button', { name: 'К оформлению' });
    expect(observe).toHaveBeenCalledWith(document.getElementById('trip-total'));
    expect(checkout()).toBeVisible();
    change(true);
    expect(checkout()).toBeNull();
    change(false);
    expect(checkout()).toBeVisible();
    viewport.height = window.innerHeight / 2;
    act(() => {
        viewport.dispatchEvent(new Event('resize'));
    });
    expect(checkout()).toBeNull();
    viewport.height = window.innerHeight;
    act(() => {
        viewport.dispatchEvent(new Event('resize'));
    });
    expect(checkout()).toBeVisible();
    unmount();
    expect(disconnect).toHaveBeenCalledTimes(1);
});

test('После неудачного расчёта фокус переходит к причине, затем можно вернуться к городу выезда', async () => {
    watchTotal();
    const store = prepareEvent();
    store.dispatch(setPlanParams(undefined));
    const { get } = mockApi();
    get.mockResolvedValue(
        response({
            ...concert,
            plan: null,
            groupTransfer: null,
            choices: null,
            issue: {
                code: 'NO_ROUTE',
                message: 'Нет маршрута',
            },
        }),
    );
    renderWithStore(<EventPlanner />, store);
    await click('Спланировать поездку');
    expect(screen.getByRole('alert')).toHaveFocus();
    expect(document.getElementById('trip-total')).toBeNull();
    await click('Изменить условия');
    expect(screen.getByLabelText('Откуда')).toHaveFocus();
});
