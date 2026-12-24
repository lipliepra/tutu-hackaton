import { useStore } from 'react-redux';
import { useLocation } from 'react-router';
import {
    render,
    screen,
} from '@testing-library/react';

import { store } from '../../../store';
import { ProviderWrapper } from '../../ProviderWrapper';
import {
    PROVIDER_WRAPPER_CHILDREN,
    PROVIDER_WRAPPER_PROBE_TEXT,
} from './constants';

let capturedStore: unknown = null;

const Probe = () => {
    capturedStore = useStore();
    useLocation();

    return <div>{PROVIDER_WRAPPER_PROBE_TEXT}</div>;
};

describe('Тесты на компонент ProviderWrapper /', () => {
    test('Вывод дочерних элементов', () => {
        render(<ProviderWrapper>{PROVIDER_WRAPPER_CHILDREN}</ProviderWrapper>);

        expect(screen.getByText(PROVIDER_WRAPPER_CHILDREN)).toBeInTheDocument();
    });

    test('Предоставление Redux-стора и роутер-контекста дочерним элементам', () => {
        render(
            <ProviderWrapper>
                <Probe />
            </ProviderWrapper>,
        );

        expect(screen.getByText(PROVIDER_WRAPPER_PROBE_TEXT)).toBeInTheDocument();
        expect(capturedStore).toBe(store);
    });
});
