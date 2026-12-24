import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { Booking } from './Booking';
import { TransferSummary } from './Booking/TransferSummary';
import { TransferRequest } from './TransferRequest';
import {
    hasPlanIssueSelector,
    isEditingSelector,
} from '../redux/store/selectors';

export const PlanResult: FC = () => {
    const editing = useSelector(isEditingSelector);
    const hasPlanIssue = useSelector(hasPlanIssueSelector);

    if (!editing) return <Booking />;

    if (!hasPlanIssue) return null;

    return (
        <div>
            <TransferSummary />

            <TransferRequest />
        </div>
    );
};
