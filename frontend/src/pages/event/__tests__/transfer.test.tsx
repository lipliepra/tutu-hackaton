import {
    act,
    fireEvent,
    screen,
} from '@testing-library/react';

import {
    concert,
    request,
    transfer,
} from '../../../common/tests/fixtures';
import { openPage } from '../../../common/tests/openPage';
import {
    button,
    change,
    click,
    mockApi,
    response,
    textOnPage,
} from '../../../common/tests/store';

const joined = {
    ...transfer,
    myRequest: request,
    stops: transfer.stops.map((stop, index) => ({
        ...stop,
        passengers: stop.passengers + Number(index === 0),
    })),
};

const start = async () => {
    const api = mockApi();
    api.get.mockResolvedValue(response(concert));
    await openPage('/events/dora');
    await screen.findByText('Параметры бронирования');
    await click(/Выбрать трансфер/);

    return api;
};

test('Заявка на трансфер и отзыв меняют число пассажиров только после подтверждения API', async () => {
    const {
        put,
        remove,
    } = await start();

    put.mockResolvedValue(response(joined));
    remove.mockRejectedValueOnce({ response: { status: 400 } }).mockResolvedValue(response(transfer));
    expect(textOnPage()).toContain('42 из 45');
    await click(screen.getByText('Маршрут и участники'));
    await click('Обратно');
    expect(button('Обратно')).toHaveAttribute('aria-pressed', 'true');
    await click('Туда');
    await click('Познакомиться с попутчиками');
    expect(screen.getByRole('status')).toHaveTextContent('Чат попутчиков');
    await click('Познакомиться с попутчиками');
    await click('Присоединиться');
    expect(screen.getByLabelText('Место посадки')).toHaveFocus();
    change('Место посадки', 'Невьянск');
    change('Пассажиры', '2');
    expect(button('Отправить заявку на 2 человек')).toBeEnabled();
    change('Место посадки', 'Нижний Тагил');
    change('Пассажиры', '1');
    expect(put).not.toHaveBeenCalled();
    const submit = button(/Отправить заявку/);
    await act(async () => {
        fireEvent.click(submit);
        fireEvent.click(submit);
    });
    expect(put).toHaveBeenCalledTimes(1);
    expect(put.mock.calls[0][1]).toEqual(request);
    expect(textOnPage()).toContain('43 из 45');
    expect(screen.getByRole('status')).toHaveTextContent('Заявка принята');
    await click(/Отозвать заявку/);
    expect(screen.getByRole('alert')).toHaveTextContent('Не удалось отозвать');
    await click(/Отозвать заявку/);
    expect(textOnPage()).toContain('42 из 45');
    await click('Свернуть');
    expect(screen.queryByRole('form')).toBeNull();
    await click(/С ночёвкой/);
    expect(textOnPage()).toContain('Уральский двор');
});

test('Ошибка проверки после тайм-аута не провоцирует повторную отправку', async () => {
    const {
        put,
        get,
    } = await start();

    put.mockRejectedValueOnce(new Error());
    get.mockRejectedValueOnce(new Error()).mockResolvedValue(response({
        ...concert,
        groupTransfer: joined,
    }));
    await click('К заявке');
    await click(/Отправить заявку/);
    await click(/Проверить ещё раз/);
    expect(screen.getByRole('status')).toHaveTextContent('Заявка принята');
    expect(put).toHaveBeenCalledTimes(1);
});

test('При отказе API остаётся открытой форма с введённым числом пассажиров', async () => {
    const { put } = await start();
    put.mockRejectedValueOnce({ response: { status: 400 } });
    await click('Присоединиться');
    change('Пассажиры', '3');
    await click(/Отправить заявку/);
    expect(screen.getByRole('alert')).toHaveTextContent('Не удалось отправить');
    expect(screen.getByLabelText('Пассажиры')).toHaveValue(3);
    expect(button('Повторить')).toBeEnabled();
});
