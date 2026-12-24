import {
    render,
    screen,
} from '@testing-library/react';

import { trip } from '../../../common/tests/fixtures';
import { TripDocument } from '../components/Booking/TripDocument';
import { downloadPng } from '../utils/downloadPng';
import { getTripDocuments } from '../utils/getTripDocuments';

const ticket = {
    ...getTripDocuments(trip)[0],
    cost: undefined,
};

beforeEach(() => {
    vi.stubGlobal(
        'Image',
        class {
            naturalWidth = 420;
            naturalHeight = 480;
            src = '';
            decode = vi.fn().mockResolvedValue(undefined);
        },
    );
});

afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
});

test('Включённую услугу экспортирует из SVG в PNG с тройным разрешением', async () => {
    const drawImage = vi.fn();
    const context = { drawImage } as unknown as CanvasRenderingContext2D;
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(context);
    const url = vi
        .spyOn(HTMLCanvasElement.prototype, 'toDataURL')
        .mockReturnValue('data:image/png;base64,abc');

    const download = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
    const { container } = render(<TripDocument
        number='A1'
        people={1}
        ticket={ticket}
    />);

    expect(screen.getByText('Включено')).toBeInTheDocument();
    const image = container.querySelector('svg');
    if (!image) throw new Error('Нет изображения билета');
    await downloadPng(image, 'Билет A1');
    expect(drawImage).toHaveBeenCalledWith(
        expect.objectContaining({ src: expect.stringContaining('data:image/svg+xml') }),
        0,
        0,
        1260,
        1440,
    );
    expect(url).toHaveBeenCalledWith('image/png');
    expect(download).toHaveBeenCalledTimes(1);
    expect(download.mock.contexts[0]).toMatchObject({
        download: 'Билет A1.png',
        href: 'data:image/png;base64,abc',
    });
});

test('Не начинает скачивание, если браузер не смог открыть холст', async () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
    const download = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    await expect(downloadPng(svg, 'Билет')).rejects.toThrow('Не удалось создать изображение');
    expect(download).not.toHaveBeenCalled();
});
