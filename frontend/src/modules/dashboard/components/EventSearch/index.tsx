import {
    type FC,
    type SubmitEventHandler,
} from 'react';
import cn from 'classnames';

import { ROUTING_URLS } from '../../../../common/constants/urls';
import { navigation } from '../../../../common/utils/navigation';
import { prefetchRoute } from '../../../../common/utils/routePrefetch';
import styles from '../../index.module.scss';
import { type IEventSearchProps } from '../../types';
import { BudgetField } from './BudgetField';
import { DateField } from './DateField';
import { DestinationField } from './DestinationField';
import { OriginField } from './OriginField';
import { PeopleField } from './PeopleField';
import { QueryField } from './QueryField';
import { SearchButton } from './SearchButton';
import { TripTicketSwitch } from './TripTicketSwitch';

export const EventSearch: FC<IEventSearchProps> = ({
    compact,
    onSearch,
    trip,
}) => {
    const handleSubmit: SubmitEventHandler<HTMLFormElement> = (event) => {
        event.preventDefault();

        if (onSearch) {
            onSearch();

            return;
        }

        prefetchRoute(ROUTING_URLS.URL_EVENTS);
        navigation(ROUTING_URLS.URL_EVENTS, { state: { searchEvents: true } });
    };

    return (
        <form
            className={styles.search}
            onSubmit={handleSubmit}
            aria-label={trip
                ? 'Параметры поездки'
                : 'Поиск событий'}
        >
            <div className={cn(styles.fields, { [styles.compact]: compact })}>
                <OriginField trip={trip} />

                <DestinationField city={trip?.city} />

                <DateField field='departureFrom' />

                <DateField field='returnBy' />

                {!compact && <PeopleField />}

                <BudgetField />

                {!compact && !trip && <QueryField />}

                <SearchButton
                    isTrip={Boolean(trip)}
                    prefetch={!onSearch}
                />
            </div>

            {trip && <TripTicketSwitch />}
        </form>
    );
};
