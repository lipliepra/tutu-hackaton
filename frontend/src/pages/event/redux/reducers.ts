import {
    createSlice,
    type PayloadAction,
} from '@reduxjs/toolkit';

import { RuntimeStatuses } from '../../../common/enums/statuses';
import { type IGroupTransfer } from '../../../common/types/trips';
import { resetModuleState } from '../../../common/utils/resetModuleState';
import { EVENT_DEFAULT_STATE } from './store/initial';
import { getMissingSelection } from '../utils/getMissingSelection';
import {
    type IContactFieldChange,
    type IEventError,
    type IEventResult,
    type IEventRootState,
    type IEventSource,
    type TPlanParams,
} from '../types';

export const {
    reducer: eventReducers,
    actions: {
        setEventSource,
        setPlanParams,
        setEventStatus,
        setEvent,
        setEventError,
        setContactField,
        validateContacts,
        setBookingStatus,
        setTransferStatus,
        setTransfer,
        setTransferCity,
        setTransferPeople,
        resetEvent,
        acceptPrice,
        setSelection,
        setPanel,
        setCheckingTransfer,
    },
} = createSlice({
    name: 'event',
    initialState: EVENT_DEFAULT_STATE,
    reducers: {
        setEventSource: (state, { payload }: PayloadAction<IEventSource>) => {
            state.source = payload;
            state.selection = payload.openRequest
                ? 'transfer'
                : 'trip';
            state.panel = payload.openRequest
                ? 'request'
                : null;
        },

        setPlanParams: (state, { payload }: PayloadAction<TPlanParams | undefined>) => {
            if (state.params?.origin !== payload?.origin || state.params?.people !== payload?.people) {
                delete state.transferCity;
                delete state.transferPeople;
                state.transferStatus = RuntimeStatuses.BeforeInitial;
            }

            if (state.panel === 'contacts') state.panel = null;
            delete state.acceptedPrice;
            state.params = payload;
            state.bookingStatus = RuntimeStatuses.BeforeInitial;
        },

        setSelection: (state, { payload }: PayloadAction<IEventRootState['selection']>) => {
            state.selection = payload;
            state.panel = null;
            delete state.acceptedPrice;
        },

        setPanel: (state, { payload }: PayloadAction<IEventRootState['panel']>) => {
            state.panel = payload;
        },

        acceptPrice: (state, { payload }: PayloadAction<number>) => {
            state.acceptedPrice = payload;
        },

        setCheckingTransfer: (state, { payload }: PayloadAction<boolean>) => {
            state.checkingTransfer = payload;
        },

        setEventStatus: (state, { payload }: PayloadAction<RuntimeStatuses>) => {
            state.status = payload;
            delete state.error;
        },

        setEvent: (state, { payload }: PayloadAction<IEventResult>) => {
            if (state.data?.plan?.totalPrice !== payload.plan?.totalPrice) {
                delete state.acceptedPrice;
                if (state.panel === 'contacts') state.panel = null;
            }

            if (getMissingSelection(state, payload)) {
                state.selection = 'missing';
                state.panel = null;
            }

            state.data = payload;
            state.isExplicit = state.params?.nights !== undefined
                && state.params.service === payload.plan?.route?.options.service;
        },

        setEventError: (state, { payload }: PayloadAction<IEventError>) => {
            state.status = RuntimeStatuses.Error;
            state.error = payload;
        },

        validateContacts: (state) => {
            state.validateContacts = true;
        },

        setContactField: (state, { payload }: PayloadAction<IContactFieldChange>) => {
            state.contacts[payload.field] = payload.value;
        },

        setBookingStatus: (state, { payload }: PayloadAction<RuntimeStatuses>) => {
            state.bookingStatus = payload;

            if (payload === RuntimeStatuses.Ready) state.contacts = EVENT_DEFAULT_STATE.contacts;
        },

        setTransferStatus: (state, { payload }: PayloadAction<RuntimeStatuses>) => {
            state.transferStatus = payload;
        },

        setTransfer: (state, { payload }: PayloadAction<IGroupTransfer>) => {
            if (state.data) state.data.groupTransfer = payload;

            if (payload.myRequest) {
                state.transferCity = payload.myRequest.city;
                state.transferPeople = String(payload.myRequest.people);
            }
        },

        setTransferCity: (state, { payload }: PayloadAction<string>) => {
            state.transferCity = payload;
        },

        setTransferPeople: (state, { payload }: PayloadAction<string>) => {
            state.transferPeople = payload;
        },

        resetEvent: resetModuleState(EVENT_DEFAULT_STATE),
    },
});
