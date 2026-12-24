import { type ReducersMapObject } from '@reduxjs/toolkit';

import { type IRootState } from '../common/types/store';
import { dashboardSlice } from '../modules/dashboard/redux/dashboardSlice';
import { createStore } from './utils';

const ROOT_REDUCERS: ReducersMapObject<IRootState> = { dashboard: dashboardSlice.reducer };

export const store = createStore(ROOT_REDUCERS);
