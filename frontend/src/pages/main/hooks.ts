import { useEffect } from 'react';

import { useActions } from '../../common/hooks/useActions';
import { mainPageActions } from './redux/actions';

export const useInitMain = () => {
    const {
        getMainEvents,
        resetMainPage,
    } = useActions(mainPageActions);

    useEffect(() => {
        getMainEvents();

        return () => { resetMainPage(); };
    }, [
        getMainEvents,
        resetMainPage,
    ]);
};
