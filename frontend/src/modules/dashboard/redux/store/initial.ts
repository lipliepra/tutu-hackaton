import {
    DATES,
    DESTINATIONS,
    GROUP_SIZES,
    ORIGINS,
} from '../../constants';
import { type TDashboardState } from '../../types';

export const DASHBOARD_INITIAL_STATE: TDashboardState = {
    origin: ORIGINS[0],
    destination: DESTINATIONS[0],
    departureFrom: DATES[0],
    returnBy: DATES[0],
    people: GROUP_SIZES[0],
    budget: '',
    hasTicket: false,
    query: '',
};
