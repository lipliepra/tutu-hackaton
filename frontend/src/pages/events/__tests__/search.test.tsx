import {
    fireEvent,
    screen,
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

const results = response({ list: [trip] });
const empty = response({ list: [] });
const path = '/events';

test('Категории фильтруют уникальные события, выбор билета и формата обновляет выдачу', async () => {
    const { get } = mockApi();
    const sport = {
        ...trip,
        id: 'hockey',
        category: 'sports',
        sport: 'Хоккей',
        title: 'Матч',
        people: 2,
        route: null,
        transportPrice: 0,
        accommodationPrice: 0,
    };

    get.mockResolvedValue(
        response({ list: [
            {
                ...trip,
                totalPrice: 7000,
            },
            trip,
            {
                ...trip,
                totalPrice: 5300,
            },
            sport,
            {
                ...flight.event,
                ...flight.plan,
                hasTicket: true,
            },
        ] }),
    );
    await openPage(path);
    expect(get).not.toHaveBeenCalled();
    await click('Спорт');
    expect(link('Матч')).toBeVisible();
    expect(screen.queryByText('Дора')).toBeNull();
    await click('Спорт');
    await click('Все');
    expect(get).toHaveBeenCalledTimes(1);
    expect(textOnPage()).toContain('4 970');
    expect(textOnPage()).toContain('Автобус и самолёт');
    expect(textOnPage()).not.toContain('7 000');
    await click('На выходные');
    expect(get.mock.lastCall?.[1]?.params.format).toBe('weekend');
    await click(screen.getByRole('switch'));
    expect(get.mock.lastCall?.[1]?.params.hasTicket).toBe(true);
    await click(/Сбросить фильтры/);
    expect(get.mock.lastCall?.[1]?.params.format).toBeUndefined();
    expect(screen.getByRole('switch')).toBeChecked();
});

test('Из выдачи открывается выбранный маршрут, обратный переход восстанавливает поиск', async () => {
    const { get } = mockApi();
    get.mockResolvedValueOnce(results).mockResolvedValue(response(concert));
    await openPage(path);
    change('Что ищем', 'Дора');
    change('Человек', '2');
    change('Бюджет на всех, ₽', '10000');
    await click('Найти события');
    fireEvent.focus(link('Дора'));
    await click(link('Дора'));
    await screen.findByText('Параметры бронирования');
    expect(get.mock.lastCall?.[1]?.params).toMatchObject({
        people: 2,
        nights: 1,
        returnDeparture: '08:00',
    });
    await click(link('К результатам поиска'));
    expect(screen.getByLabelText('Что ищем')).toHaveValue('Дора');
    expect(screen.getByLabelText('Человек')).toHaveValue('2');
    expect(get).toHaveBeenCalledTimes(2);
});

test('Пустой результат предлагает минимальный проверенный бюджет и сохраняет остальные поля', async () => {
    const { get } = mockApi();
    get.mockResolvedValueOnce(empty).mockResolvedValue(results);
    await openPage(path);
    change('Бюджет на всех, ₽', '100');
    change('Выехать не раньше', '26 декабря');
    await click('Найти события');
    expect(get.mock.lastCall?.[1]?.params.budget).toBeUndefined();
    await click(/Увеличить бюджет до/);
    expect(screen.getByLabelText('Бюджет на всех, ₽')).toHaveValue(4970);
    expect(screen.getByLabelText('Выехать не раньше')).toHaveValue('26 декабря');
    expect(link('Дора')).toBeVisible();
});

test('Сбои поиска и поиска альтернатив допускают повтор, пустая выдача возвращает фокус форме', async () => {
    const { get } = mockApi();
    get.mockResolvedValueOnce(response())
        .mockResolvedValueOnce(empty)
        .mockResolvedValueOnce(response())
        .mockResolvedValue(empty);
    await openPage(path);
    change('Вернуться до', '26 декабря');
    await click('Найти события');
    expect(screen.getByRole('alert')).toHaveTextContent('Не удалось проверить маршруты');
    await click('Повторить');
    expect(screen.getByRole('alert')).toHaveTextContent('Не удалось проверить другие варианты');
    await click('Повторить');
    await click('Изменить условия');
    expect(screen.getByLabelText('Откуда')).toHaveFocus();
});

test('Подсказки снимают только неподходящую категорию или формат', async () => {
    const { get } = mockApi();
    get.mockResolvedValue(results);
    await openPage(path);
    await click('Спорт');
    await click('Показать все категории');
    expect(button('Все')).toHaveAttribute('aria-pressed', 'true');
    get.mockResolvedValueOnce(empty);
    await click('На вечер');
    await click('Показать все форматы');
    expect(link('Дора')).toBeVisible();
});

test.each([
    [
        'Выехать не раньше',
        'Снять ограничение по выезду',
    ],
    [
        'Вернуться до',
        'Снять ограничение по возвращению',
    ],
])('Снятие даты «%s»', async (label, suggestion) => {
    const { get } = mockApi();
    get.mockResolvedValueOnce(empty).mockResolvedValue(results);
    await openPage(path);
    change(label, '26 декабря');
    await click('Найти события');
    await click(suggestion);
    expect(screen.getByLabelText(label)).toHaveValue('Любая');
    expect(link('Дора')).toBeVisible();
});
