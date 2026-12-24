import {
    type FC,
    type SubmitEventHandler,
} from 'react';
import { useSelector } from 'react-redux';
import cn from 'classnames';

import { ROUTING_URLS } from '../../../../common/constants/urls';
import { navigation } from '../../../../common/utils/navigation';
import { prefetchRoute } from '../../../../common/utils/routePrefetch';
import styles from '../../index.module.scss';
import { searchDatesSelector } from '../../redux/store/selectors';
import { type IEventSearchProps } from '../../types';
import { isDateRangeValid } from '../../utils/isDateRangeValid';
import { BudgetField } from './BudgetField';
import { DateField } from './DateField';
import { DestinationField } from './DestinationField';
import { OriginField } from './OriginField';
import { PeopleField } from './PeopleField';
import { QueryField } from './QueryField';
import { SearchButton } from './SearchButton';
import { TripConditions } from './TripConditions';
import { TripTicketSwitch } from './TripTicketSwitch';

export const EventSearch: FC<IEventSearchProps> = ({
    compact,
    onSearch,
    trip,
}) => {
    const dates = useSelector(searchDatesSelector);

    const handleSubmit: SubmitEventHandler<HTMLFormElement> = (event) => {
        event.preventDefault();

        if (!isDateRangeValid(dates.departureFrom, dates.returnBy)) {
            event.currentTarget.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();

            return;
        }

        if (onSearch) {
            onSearch();

            return;
        }

        prefetchRoute(ROUTING_URLS.URL_EVENTS);
        navigation(ROUTING_URLS.URL_EVENTS, { state: { searchEvents: true } });
    };

    if (trip) {
        return (
            <form
                aria-label='Параметры поездки'
                className={cn(styles.search, styles.trip)}
                onSubmit={handleSubmit}
            >
                <div className={styles.fields}>
                    <OriginField trip={trip} />

                    <PeopleField />
                </div>

                <SearchButton
                    prefetch={false}
                    isTrip
                />

                <TripConditions />

                <TripTicketSwitch />
            </form>
        );
    }

    return (
        <form
            aria-label='Поиск событий'
            className={styles.search}
            onSubmit={handleSubmit}
        >
            <div className={cn(styles.fields, { [styles.compact]: compact })}>
                <OriginField />

                <DestinationField />

                <DateField field='departureFrom' />

                <DateField field='returnBy' />

                {!compact && <PeopleField />}

                <BudgetField />

                {!compact && <QueryField />}

                <SearchButton
                    isTrip={false}
                    prefetch={!onSearch}
                />
            </div>
        </form>
    );
};
