import { Dashboard } from '../../../modules/dashboard';
import { store } from '../../../store';
import { FeaturedEvents } from '../components/FeaturedEvents';
import { TravelIntro } from '../components/TravelIntro';
import styles from '../index.module.scss';
import { mainReducers } from '../redux/reducers';
import { useInitMain } from '../hooks';

store.addModule('main', mainReducers);

export default () => {
    useInitMain();

    return (
        <main>
            <div
                className={styles.hero}
                data-test-id='mainPageHeader'
            >
                <TravelIntro />

                <Dashboard />
            </div>

            <FeaturedEvents />
        </main>
    );
};
