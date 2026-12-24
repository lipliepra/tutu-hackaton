import { type TDashboardState } from '../../modules/dashboard/redux/dashboardSlice';

/** Постоянная часть состояния, доступная до загрузки любой страницы. */
export interface IRootState {
    dashboard: TDashboardState;
}
