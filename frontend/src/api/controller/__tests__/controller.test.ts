import axios, { type AxiosAdapter } from 'axios';

import { API_CONTROLLER } from '../index';
import {
    CONTROLLER_CONFIG,
    CONTROLLER_DATA,
    CONTROLLER_RESPONSE,
    CONTROLLER_URL,
} from './stubs';
import { API_CONTROLLER_CONFIG } from '../constants';

const adapter = vi.hoisted(() => vi.fn<AxiosAdapter>());

vi.mock('axios', async (importOriginal) => {
    const { default: client } = await importOriginal<{ default: typeof axios }>();

    return { default: client.create({ adapter }) };
});

describe('Тесты на API_CONTROLLER', () => {
    beforeEach(() => {
        adapter.mockReset().mockImplementation((config) => Promise.resolve({
            config,
            status: 200,
            statusText: 'OK',
            headers: {},
            data: CONTROLLER_RESPONSE,
        }));
    });

    test('Использует базовый адрес API и запрашивает JSON', async () => {
        const { config } = await API_CONTROLLER.get(CONTROLLER_URL);

        expect(axios.getUri(config)).toBe(`${API_CONTROLLER_CONFIG.baseURL}/events`);
        expect(config.headers.get('Accept')).toBe('application/json');
        expect(config.headers.has('Authorization')).toBe(false);
    });

    test.each(['get',
        'delete'] as const)('%s передаёт параметры и возвращает ответ сервера', async (method) => {
        const {
            config,
            data,
        } = await API_CONTROLLER[method](CONTROLLER_URL, CONTROLLER_CONFIG);

        expect(config).toMatchObject({
            method,
            url: CONTROLLER_URL,
            params: CONTROLLER_CONFIG.params,
        });
        expect(data).toEqual(CONTROLLER_RESPONSE);
    });

    test.each(['get',
        'delete'] as const)('%s работает без дополнительных параметров', async (method) => {
        const { config } = await API_CONTROLLER[method](CONTROLLER_URL);

        expect(config.method).toBe(method);
        expect(config.params).toBeUndefined();
        expect(config.data).toBeUndefined();
    });

    test.each(['post',
        'put'] as const)('%s отправляет JSON вместе с параметрами запроса', async (method) => {
        const {
            config,
            data,
        } = await API_CONTROLLER[method](CONTROLLER_URL, CONTROLLER_DATA, CONTROLLER_CONFIG);

        expect(config).toMatchObject({
            method,
            url: CONTROLLER_URL,
            params: CONTROLLER_CONFIG.params,
            data: JSON.stringify(CONTROLLER_DATA),
        });
        expect(data).toEqual(CONTROLLER_RESPONSE);
    });

    test.each(['post',
        'put'] as const)('%s отправляет JSON без дополнительных параметров', async (method) => {
        const { config } = await API_CONTROLLER[method](CONTROLLER_URL, CONTROLLER_DATA);

        expect(config.method).toBe(method);
        expect(config.params).toBeUndefined();
        expect(config.data).toBe(JSON.stringify(CONTROLLER_DATA));
    });

    test('Передаёт ошибку сети вызывающему коду', async () => {
        const error = new Error('Ошибка сети');

        adapter.mockRejectedValueOnce(error);

        await expect(API_CONTROLLER.get(CONTROLLER_URL)).rejects.toBe(error);
    });
});
