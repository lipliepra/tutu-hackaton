import {
    render,
    screen,
} from '@testing-library/react';

import { type TLazyComponent } from '../../../utils/retryLazy';
import { WithEntry } from '../../WithEntry';

const makeSuspendingComp = (isLoaded: boolean) => {
    const Comp = () => { throw new Promise<never>(() => {}); };

    Object.defineProperty(Comp, 'isLoaded', { value: isLoaded });

    return Comp as unknown as TLazyComponent<Record<string, never>>;
};

describe('Тесты на HOC WithEntry /', () => {
    test('Показывает общий загрузчик, пока загружается модуль', () => {
        const Entry = WithEntry(makeSuspendingComp(false));

        render(<Entry />);

        expect(screen.getByRole('status')).toHaveTextContent(/^Загрузка$/);
    });

    test('Пропускает загрузчик, если модуль уже загружен', () => {
        const Entry = WithEntry(makeSuspendingComp(true));

        const { container } = render(<Entry />);

        expect(screen.queryByRole('status')).not.toBeInTheDocument();
        expect(container).toBeEmptyDOMElement();
    });
});
