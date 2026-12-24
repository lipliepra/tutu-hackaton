import { screen } from '@testing-library/react';

import { trip } from '../../../common/tests/fixtures';
import {
    click,
    renderWithStore,
} from '../../../common/tests/store';
import { DocumentPreview } from '../components/Booking/DocumentPreview';
import { downloadPng } from '../utils/downloadPng';
import { getTripDocuments } from '../utils/getTripDocuments';

vi.mock('../components/Booking/TripDocument', () => ({ TripDocument: () => null }));

vi.mock('../utils/downloadPng', () => ({ downloadPng: vi.fn() }));

test('Окно без изображения позволяет закрыть билет, но не пытается скачать пустой файл', async () => {
    const close = vi.fn();
    renderWithStore(
        <DocumentPreview
            number='A1'
            onClose={close}
            people={1}
            ticket={getTripDocuments(trip)[0]}
        />,
    );
    await click('Скачать PNG');
    expect(downloadPng).not.toHaveBeenCalled();
    expect(screen.getByRole('dialog')).toBeVisible();
    await click('Закрыть');
    expect(close).toHaveBeenCalledTimes(1);
});
