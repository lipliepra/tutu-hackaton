import {
    fireEvent,
    screen,
    within,
} from '@testing-library/react';

import {
    booking,
    concert,
    flight,
    request,
    transfer,
    trip,
} from '../../../common/tests/fixtures';
import { openPage } from '../../../common/tests/openPage';
import {
    click,
    link,
    mockApi,
    response,
    textOnPage,
} from '../../../common/tests/store';

const path = '/events/trips';
const pending = {
    ...request,
    event: concert.event,
    status: 'collecting',
    price: null,
};

test('Бронирование и заявки с разными статусами видны отдельно, срок уточняется по событию', async () => {
    const { get } = mockApi();
    const accepted = {
        ...pending,
        event: flight.event,
        status: 'confirmed',
        price: 1200,
    };

    get.mockResolvedValueOnce(response())
        .mockResolvedValueOnce(response({
            list: [booking],
            transferRequests: [
                pending,
                accepted,
            ],
        }))
        .mockResolvedValue(response({
            ...concert,
            groupTransfer: {
                ...transfer,
                myRequest: request,
            },
        }));
    await openPage(path);
    await screen.findByRole('alert');
    await click('Повторить');
    expect(textOnPage()).toContain('Трансфер подтверждён');
    expect(textOnPage()).toContain('Решение до 25 декабря');
    expect(link(trip.title)).toHaveAttribute('href', '/events/dora?bookingId=order-1');
    await click(link(/Дора.*Открыть заявку/));
    await screen.findByText('Заявка принята');
    expect(screen.getByRole('status')).toHaveTextContent('Нижний Тагил');
});

test('Ошибка уточнения срока не скрывает заявку', async () => {
    mockApi()
        .get.mockResolvedValueOnce(response({
            list: [],
            transferRequests: [pending],
        }))
        .mockRejectedValue(new Error());
    await openPage(path);
    expect(await screen.findByText('Срок решения уточняется')).toBeVisible();
    expect(link(/Открыть заявку/)).toBeVisible();
});

test('Билеты и ваучеры заказа открываются в диалоге, закрытие возвращает прокрутку', async () => {
    mockApi().get.mockResolvedValue(response({
        ...concert,
        budget: 5500,
    }));
    await openPage('/events/dora?bookingId=order-1');
    const section = await screen.findByRole('region', { name: 'Билеты и ваучеры' });
    const cards = within(section).getAllByRole('button');
    expect(cards).toHaveLength(4);
    for (const card of cards) {
        await click(card);
        const dialog = screen.getByRole('dialog');
        expect(document.body).toHaveClass('scroll-hidden');
        expect(dialog.querySelector('svg')).toBeInTheDocument();
        await click('Скачать PNG');
        expect(screen.getByRole('alert')).toHaveTextContent('Не удалось скачать');
        await click('Закрыть');
        expect(document.body).not.toHaveClass('scroll-hidden');
    }
    await click(cards[0]);
    fireEvent.click(screen.getByRole('dialog'));
    expect(screen.queryByRole('dialog')).toBeNull();
});

test('Список без бронирований даёт перейти к новому поиску', async () => {
    mockApi()
        .get.mockResolvedValueOnce(response({
            list: [],
            transferRequests: [],
        }))
        .mockResolvedValue(response({ list: [trip] }));
    await openPage(path);
    await click(link('Найти события'));
    await screen.findByText('Найдено событий');
    expect(link('Дора')).toBeVisible();
});
