import {
    fireEvent,
    render,
    screen,
} from '@testing-library/react';

import { EventCarousel } from '../components/FeaturedEvents/EventCarousel';
import { EventList } from '../components/FeaturedEvents/EventList';

vi.mock('../components/FeaturedEvents/EventList', () => ({ EventList: vi.fn() }));

test('Оставляет навигацию недоступной до появления списка', () => {
    vi.mocked(EventList).mockReturnValue(null);
    render(<EventCarousel />);
    expect(screen.getByRole('button', { name: 'Следующие события' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Предыдущие события' })).toBeDisabled();
});

test('Не прокручивает уже снятый с экрана список', () => {
    vi.mocked(EventList).mockImplementation(({ ref }) => <ul ref={ref} />);
    const { rerender } = render(<EventCarousel />);
    const list = screen.getByRole('list');
    list.scrollBy = vi.fn();
    Object.defineProperty(list, 'scrollWidth', { value: 800 });
    fireEvent.resize(window);
    const next = screen.getByRole('button', { name: 'Следующие события' });
    expect(next).toBeEnabled();
    vi.mocked(EventList).mockReturnValue(null);
    rerender(<EventCarousel />);
    fireEvent.click(next);
    expect(list.scrollBy).not.toHaveBeenCalled();
});
