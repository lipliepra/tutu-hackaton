import { useEffect } from 'react';
import { useSelector } from 'react-redux';

import { useActions } from '../../common/hooks/useActions';
import { tripsPageActions } from './redux/actions';
import { hasTransferRequestsSelector } from './redux/store/selectors';

export const useInitTrips = () => {
    const {
        getTrips,
        resetTripsPage,
    } = useActions(tripsPageActions);

    const hasTransferRequests = useSelector(hasTransferRequestsSelector);

    useEffect(() => {
        getTrips();

        return () => { resetTripsPage(); };
    }, [
        getTrips,
        resetTripsPage,
    ]);

    useEffect(() => {
        if (!hasTransferRequests) return;

        window.addEventListener('focus', getTrips);

        return () => { window.removeEventListener('focus', getTrips); };
    }, [
        getTrips,
        hasTransferRequests,
    ]);
};
