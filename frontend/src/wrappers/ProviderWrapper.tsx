import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router';

import { type CFC } from '../common/types/common';
import { store } from '../store';

export const ProviderWrapper: CFC = ({ children }) => (
    <BrowserRouter>
        <Provider store={store}>
            {children}
        </Provider>
    </BrowserRouter>
);
