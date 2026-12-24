import {
    fireEvent,
    screen,
    waitFor,
} from '@testing-library/react';

import {
    booking,
    concert,
    flight,
    trip,
} from '../../../common/tests/fixtures';
import { openPage } from '../../../common/tests/openPage';
import {
    button,
    change,
    click,
    mockApi,
    response,
    settle,
    textOnPage,
} from '../../../common/tests/store';

const path = '/events/dora';
const start = async () => {
    const api = mockApi();
    api.get.mockResolvedValue(response(concert));
    await openPage(path);
    await screen.findByText('Параметры бронирования');

    return api;
};

const checkout = () => screen.getAllByRole('button', { name: /К оформлению|Продолжить за/ })[0];

test('Пересчёт по билету, выбор отеля и обоих рейсов передают новые параметры', async () => {
    const { get } = await start();
    expect(textOnPage()).toContain('На автобус в 22:40 не хватает 10 минут');
    await click(screen.getByText('Почему я не успеваю?'));
    expect(textOnPage()).toContain('нужно 50 мин');
    get.mockResolvedValueOnce(
        response({
            ...concert,
            plan: {
                ...concert.plan,
                hasTicket: true,
                totalPrice: 3470,
            },
            choices: null,
        }),
    );
    await click(screen.getByRole('switch'));
    expect(textOnPage()).toContain('3 470 ₽');
    await click(screen.getByRole('switch'));
    expect(textOnPage()).toContain('4 970 ₽');
    let options = trip.route.options;
    for (const [label, value, key] of [
        [
            'Рейс туда',
            '13:15',
            'departure',
        ],
        [
            'Рейс обратно',
            '12:30',
            'returnDeparture',
        ],
        [
            'Выбрать отель',
            '1',
            'hotel',
        ],
    ]) {
        const option = key === 'hotel'
            ? 1
            : value;

        options = {
            ...options,
            [key]: option,
        };
        const route = {
            ...trip.route,
            options,
        };

        get.mockResolvedValueOnce(response({
            ...concert,
            plan: {
                ...concert.plan,
                route,
            },
        }));
        change(new RegExp('^' + label), value);
        await settle();
        expect(get).toHaveBeenLastCalledWith(
            path,
            expect.objectContaining({ params: expect.objectContaining({ [key]: option }) }),
        );
    }
    await click(/Две ночи/);
    expect(get.mock.lastCall?.[1]?.params.nights).toBe(2);
    expect(textOnPage()).toContain('Выбранный вариант больше недоступен');
    await click(/С ночёвкой/);
    expect(checkout()).toBeVisible();
    await click(/С ночёвкой/);
});

test('Первая форма не рассчитывает до отправки, восстанавливает ограничения и сравнивает цену', async () => {
    const { get } = mockApi();
    const groupQuote = (hasTicket: boolean) => response({
        ...concert,
        choices: null,
        plan: {
            ...concert.plan,
            people: 2,
            hasTicket,
            accommodationPrice: 4400,
            totalPrice: hasTicket
                ? 6940
                : 9940,
        },
    });

    get.mockResolvedValueOnce(response({
        ...concert,
        plan: null,
        choices: null,
    }))
        .mockResolvedValueOnce(groupQuote(true))
        .mockResolvedValueOnce(groupQuote(false))
        .mockResolvedValue(groupQuote(true));
    await openPage(path, { fromFeatured: true });
    await screen.findByText('Параметры поездки');
    await click('Дополнительные условия');
    change('Человек', '2');
    change('Выехать не раньше', '26 декабря');
    change('Вернуться до', '27 декабря');
    change('Бюджет на всех, ₽', '-1');
    await click('Дополнительные условия');
    await click('Спланировать поездку');
    expect(screen.getByText(/Введите целое число/)).toBeVisible();
    change(/^Бюджет на всех/, '7000');
    await click(screen.getByRole('switch'));
    expect(get).toHaveBeenCalledTimes(1);
    await click('Спланировать поездку');
    expect(get.mock.lastCall?.[1]?.params).toMatchObject({
        people: 2,
        hasTicket: true,
        budget: undefined,
    });
    expect(screen.getByText('Параметры бронирования')).toHaveFocus();
    expect(textOnPage()).toContain('6 940 ₽ за 2 чел.');
    expect(textOnPage()).toContain('Остаётся 60 ₽');

    await click(screen.getByRole('switch'));
    expect(get.mock.lastCall?.[1]?.params).toMatchObject(trip.route.options);
    expect(textOnPage()).toContain('9 940 ₽ за 2 чел.');
    expect(textOnPage()).toContain('Превышение на 2 940 ₽');
    expect(checkout()).toHaveTextContent('Продолжить за 9 940 ₽');

    await click(screen.getByRole('switch'));
    expect(textOnPage()).toContain('6 940 ₽ за 2 чел.');
    expect(textOnPage()).not.toContain('Превышение');
    expect(checkout()).toHaveTextContent('К оформлению');

    await click('Изменить параметры');
    await click('Дополнительные условия');
    expect(screen.getByLabelText('Вернуться до')).toHaveValue('27 декабря');
    expect(screen.getByLabelText('Бюджет на всех, ₽')).toHaveValue(7000);
    change('Бюджет на всех, ₽', '6940');
    await click('Спланировать поездку');
    expect(textOnPage()).toContain('В пределах бюджета');
});

test('Валидация контактов не теряет ввод, после неудачи можно завершить бронирование', async () => {
    const { post } = await start();
    post.mockRejectedValueOnce(new Error()).mockResolvedValue(response(booking));
    await click(checkout());
    await click('Забронировать поездку');
    expect(document.querySelectorAll('input[aria-invalid=true]')).toHaveLength(3);
    change(/^Имя/, 'Тест');
    change(/^Телефон/, '+7 900 000-00-00');
    change(/^Электронная почта/, 'wrong');
    await click('Забронировать поездку');
    expect(screen.getByLabelText(/^Электронная почта/)).toHaveFocus();
    expect(post).not.toHaveBeenCalled();
    change(/^Электронная почта/, 'test@example.org');
    await click('Свернуть');
    await waitFor(() => expect(checkout()).toHaveFocus());
    await click(checkout());
    expect(screen.getByLabelText('Имя')).toHaveValue('Тест');
    await click('Забронировать поездку');
    expect(screen.getByRole('alert')).toHaveTextContent('Не удалось оформить');
    await click('Забронировать поездку');
    await screen.findByText('Бронирование оформлено');
    expect(post.mock.lastCall?.[1]).toMatchObject({
        eventId: trip.id,
        budget: null,
    });
    expect(JSON.stringify(post.mock.calls)).not.toContain('test@example');
    expect(location.search).toContain(booking.bookingId);
});

test('Ссылки на поездку и приглашение копируются с разными параметрами', async () => {
    await start();
    const writeText = vi.fn().mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error());
    vi.stubGlobal('navigator', { clipboard: { writeText } });

    await click('Поделиться поездкой');
    expect(screen.getByRole('status')).toHaveTextContent('Ссылка на поездку скопирована');
    expect(writeText.mock.calls[0][0]).toContain('returnDeparture=08%3A00');
    await click(/Выбрать трансфер/);
    await click('Пригласить друзей');
    const field = screen.getByLabelText<HTMLInputElement>('Скопируйте ссылку на трансфер');
    fireEvent.focus(field);
    expect(field.selectionEnd).toBe(field.value.length);
    expect(field.value).toContain('transfer=1');
    expect(field.value).not.toContain('returnDeparture');
});

test('Ошибка маршрута, повтор и недоступность подходящей поездки', async () => {
    const { get } = mockApi();
    get.mockRejectedValueOnce(new Error('offline'))
        .mockResolvedValueOnce(response(concert))
        .mockRejectedValueOnce({ response: {
            status: 500,
            data: { message: 'timed out' },
        } })
        .mockResolvedValue(
            response({
                ...concert,
                plan: null,
                issue: {
                    code: 'NO_ROUTE',
                    message: 'Нет маршрута',
                },
            }),
        );
    await openPage(path);
    await screen.findByRole('alert');
    await click('Повторить');
    await click(screen.getByRole('switch'));
    expect(textOnPage()).toContain('Не удалось проверить маршруты');
    await click('Повторить');
    expect(textOnPage()).toContain('Условия поездки уточняются');
    expect(textOnPage()).toContain('Подтверждённого маршрута пока нет');
    expect(button('Присоединиться')).toBeVisible();
    await click('Присоединиться');
    expect(screen.getByLabelText('Место посадки')).toHaveFocus();
});

test('404 карточки отображает страницу ошибки', async () => {
    mockApi().get.mockRejectedValue({ response: { status: 404 } });
    await openPage('/events/unknown');
    expect(await screen.findByRole('button', { name: 'Вернуться на главную' })).toBeVisible();
});

test('Перелёт с пересадкой показывает обратное прибытие в город', async () => {
    mockApi().get.mockResolvedValue(response(flight));
    await openPage('/events/' + flight.event.id);
    await screen.findByText('Параметры бронирования');
    expect(textOnPage()).toContain('05:35');
    expect(textOnPage()).toContain('Кольцово');
    expect(textOnPage()).toContain('До аэропорта');
});
