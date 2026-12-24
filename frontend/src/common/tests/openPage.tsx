import {
    act,
    render,
} from '@testing-library/react';

import { App } from '../../app';
import {
    DASHBOARD_INITIAL_STATE,
    dashboardSlice,
} from '../../modules/dashboard/redux/dashboardSlice';
import { store } from '../../store';
import { NavigationWrapper } from '../../wrappers/NavigationWrapper';
import { ProviderWrapper } from '../../wrappers/ProviderWrapper';

export const openPage = async (path: string, state: object | null = null) => {
    window.history.replaceState({ usr: state }, '', path);
    store.dispatch(dashboardSlice.actions.replaceSearch(DASHBOARD_INITIAL_STATE));
    const page = render(
        <ProviderWrapper>
            <NavigationWrapper>
                <App />
            </NavigationWrapper>
        </ProviderWrapper>,
    );

    await act(async () => {
        await vi.dynamicImportSettled();
    });

    return page;
};
