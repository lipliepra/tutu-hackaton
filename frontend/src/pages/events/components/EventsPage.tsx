import { type FC } from 'react';

import { SearchHeader } from './SearchHeader';
import { SearchResults } from './SearchResults';
import { useInitSearch } from '../hooks';

export const EventsPage: FC = () => {
    useInitSearch();

    return (
        <main aria-label='События'>
            <SearchHeader />

            <div aria-live='polite'>
                <SearchResults />
            </div>
        </main>
    );
};
