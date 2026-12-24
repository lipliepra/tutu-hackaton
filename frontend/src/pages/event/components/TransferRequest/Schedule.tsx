import {
    type FC,
    Fragment,
} from 'react';
import { useSelector } from 'react-redux';

import { groupTransferSelector } from '../../redux/store/selectors';
import { TransferConditions } from './TransferConditions';
import { TransferTimes } from './TransferTimes';

export const Schedule: FC = () => {
    const route = useSelector(groupTransferSelector);

    if (!route || route.status === 'declined') return null;

    return (
        <Fragment>
            <TransferTimes />

            <TransferConditions />
        </Fragment>
    );
};
