import {
    fireEvent,
    screen,
} from '@testing-library/react';

import {
    createTestStore,
    renderWithStore,
} from '../../../common/tests/store';
import { EventSearch } from '../components/EventSearch';
import { dashboardActions } from '../redux/actions';
import {
    DASHBOARD_INITIAL_STATE,
    dashboardSlice,
} from '../redux/dashboardSlice';

test('Не принимает выезд позже возврата и не меняет билет без активной поездки', () => {
    const store = createTestStore();
    store.dispatch(dashboardActions.changeSearchField({
        field: 'returnBy',
        value: '26 декабря',
    }));
    store.dispatch(dashboardActions.changeSearchField({
        field: 'departureFrom',
        value: '27 декабря',
    }));
    store.dispatch(dashboardActions.changeTripTicket(true));
    expect(store.getState().dashboard).toEqual({
        ...DASHBOARD_INITIAL_STATE,
        returnBy: '26 декабря',
    });
});

test('При восстановлении неверных дат останавливает поиск и переводит фокус к возврату', () => {
    const store = createTestStore();
    const onSearch = vi.fn();
    store.dispatch(
        dashboardSlice.actions.replaceSearch({
            ...DASHBOARD_INITIAL_STATE,
            departureFrom: '27 декабря',
            returnBy: '26 декабря',
        }),
    );
    renderWithStore(<EventSearch onSearch={onSearch} />, store);
    fireEvent.submit(screen.getByRole('form', { name: 'Поиск событий' }));
    expect(onSearch).not.toHaveBeenCalled();
    expect(screen.getByText('Дата возврата не может быть раньше выезда')).toBeVisible();
    expect(screen.getByLabelText('Вернуться до')).toHaveFocus();
});
