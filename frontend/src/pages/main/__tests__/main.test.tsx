import {
    fireEvent,
    screen,
    waitFor,
} from '@testing-library/react';

import {
    concert,
    flight,
    trip,
} from '../../../common/tests/fixtures';
import { openPage } from '../../../common/tests/openPage';
import {
    button,
    change,
    click,
    link,
    mockApi,
    response,
    textOnPage,
} from '../../../common/tests/store';

const featured = response({ featuredEvents: [
    concert.event,
    flight.event,
] });

test('До отправки формы загружается только афиша, выдача получает все параметры один раз', async () => {
    const { get } = mockApi();
    get.mockResolvedValueOnce(featured)
        .mockResolvedValueOnce(response({ list: [trip] }))
        .mockResolvedValue(featured);
    await openPage('/');
    await screen.findByText('Дора');
    expect(link(/Дора/)).toHaveTextContent('Только билет');
    change('Куда', 'Екатеринбург');
    change('Выехать не раньше', '26 декабря');
    change('Вернуться до', '27 декабря');
    change('Бюджет на всех, ₽', '7000');
    expect(get).toHaveBeenCalledTimes(1);
    const submit = button('Найти события');
    fireEvent.mouseEnter(submit);
    await click(submit);
    await screen.findByText('Найдено событий');
    expect(get).toHaveBeenCalledTimes(2);
    expect(get).toHaveBeenLastCalledWith(
        '/events',
        expect.objectContaining({ params: expect.objectContaining({
            origin: 'Нижний Тагил',
            destination: 'Екатеринбург',
            departureFrom: '2026-12-26',
            returnBy: '2026-12-27',
            budget: 7000,
        }) }),
    );
    await click(link('Туту — на главную'));
    await waitFor(() => expect(link(/Дора/)).toHaveTextContent('4 970'));
    change('Откуда', 'Екатеринбург');
    expect(link(/Дора/)).toHaveTextContent('Только билет');
    expect(get).toHaveBeenCalledTimes(3);
});

test('Повторная загрузка, прокрутка карусели, пустая категория и переход по карточке', async () => {
    const { get } = mockApi();
    get.mockRejectedValueOnce(new Error('offline'))
        .mockResolvedValueOnce(featured)
        .mockResolvedValue(response(concert));
    await openPage('/');
    await screen.findByRole('alert');
    await click('Повторить');
    const list = screen.getByRole('list', { name: 'Ближайшие события' });
    Object.defineProperties(list, {
        clientWidth: { value: 300 },
        scrollWidth: { value: 900 },
    });
    fireEvent.resize(window);
    await click('Следующие события');
    expect(list.scrollBy).toHaveBeenCalledWith({ left: 300 });
    list.scrollLeft = 300;
    fireEvent.scroll(list);
    await click('Предыдущие события');
    expect(list.scrollBy).toHaveBeenCalledWith({ left: -300 });
    await click('Спорт');
    expect(textOnPage()).toContain('Пока нет событий');
    await click('Концерты');
    const card = link(/Дора/);
    await click(card);
    await screen.findByText('Параметры поездки');
    expect(location.pathname).toBe('/events/dora');
    expect(screen.getByLabelText('Откуда')).toHaveValue(trip.origin);
});

test('Все события ведут в выдачу, ссылка на поездки загружает отдельный раздел', async () => {
    const { get } = mockApi();
    get.mockResolvedValueOnce(featured)
        .mockResolvedValueOnce(response({ list: [trip] }))
        .mockResolvedValue(response({
            list: [],
            transferRequests: [],
        }));
    await openPage('/');
    await click(link('Все события'));
    await screen.findByText('Найдено событий');
    const trips = link('Мои поездки');
    fireEvent.touchStart(trips);
    await click(trips);
    await screen.findByRole('heading', { name: 'Мои поездки' });
    expect(link('Найти события')).toBeVisible();
});
