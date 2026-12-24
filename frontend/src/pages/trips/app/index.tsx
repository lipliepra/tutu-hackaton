import { store } from '../../../store';
import { TripsContent } from '../components/TripsContent';
import { tripsReducers } from '../redux/reducers';
import { useInitTrips } from '../hooks';

store.addModule('trips', tripsReducers);

export default () => {
    useInitTrips();

    return <TripsContent />;
};
