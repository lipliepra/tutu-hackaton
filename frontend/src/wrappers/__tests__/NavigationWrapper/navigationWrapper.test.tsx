import {
    render,
    screen,
} from '@testing-library/react';

import { setNavigation } from '../../../common/utils/navigation';
import { NavigationWrapper } from '../../NavigationWrapper';
import { NAVIGATION_WRAPPER_CHILDREN } from './constants';

const mocks = vi.hoisted(() => ({ navigate: vi.fn() }));

vi.mock('react-router', () => ({ useNavigate: () => mocks.navigate }));

vi.mock('../../../common/utils/navigation', () => ({ setNavigation: vi.fn() }));

describe('Тесты на компонент NavigationWrapper /', () => {
    beforeEach(() => { vi.mocked(setNavigation).mockClear(); });

    test('Вывод дочерних элементов', () => {
        render(<NavigationWrapper>{NAVIGATION_WRAPPER_CHILDREN}</NavigationWrapper>);

        expect(screen.getByText(NAVIGATION_WRAPPER_CHILDREN)).toBeInTheDocument();
    });

    test('Проброс функции навигации в setNavigation при монтировании', () => {
        render(<NavigationWrapper>{NAVIGATION_WRAPPER_CHILDREN}</NavigationWrapper>);

        expect(setNavigation).toHaveBeenCalledTimes(1);
        expect(setNavigation).toHaveBeenCalledWith(mocks.navigate);
    });
});
