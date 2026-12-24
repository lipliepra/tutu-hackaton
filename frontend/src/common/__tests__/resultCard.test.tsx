import { screen } from '@testing-library/react';

import { ResultCard } from '../components/ResultCard';
import { trip } from '../tests/fixtures';
import { renderWithStore } from '../tests/store';
import { type IEventSearchItem } from '../types/events';

test('Карточка остаётся доступной, если при форматировании маршрут уже отсутствует', () => {
    // В обычных данных без маршрута карточка пропускает вызов returnInfo.
    // Имитируем потерю данных между проверкой и чтением маршрута в returnInfo.
    const readRoute = vi
        .fn<() => IEventSearchItem['route']>()
        .mockReturnValueOnce(trip.route)
        .mockReturnValue(null);

    const event = {
        ...trip,
        get route() {
            return readRoute();
        },
    };

    renderWithStore(<ResultCard event={event} />);
    expect(screen.getByRole('link', { name: trip.title })).toHaveAttribute('href', '/events/dora');
    expect(screen.queryByText(/Возвращение в/)).not.toBeInTheDocument();
});
