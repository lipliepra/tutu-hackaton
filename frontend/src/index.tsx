import { createRoot } from 'react-dom/client';

import { App } from './app';
import { NavigationWrapper } from './wrappers/NavigationWrapper';
import { ProviderWrapper } from './wrappers/ProviderWrapper';
import './scss/app.global.scss';

const rootElem = document.getElementById('root');

if (rootElem) {
    const root = createRoot(rootElem);

    root.render(
        <ProviderWrapper>
            <NavigationWrapper>
                <App />
            </NavigationWrapper>
        </ProviderWrapper>,
    );
}
