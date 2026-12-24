import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { TransferCard } from './TransferCard';
import { transferRequestsSelector } from '../redux/store/selectors';

export const TransferRequestList: FC = () => {
    const requests = useSelector(transferRequestsSelector);

    return (
        <ul>
            {requests.map((request) => (
                <li key={request.event.id}>
                    <TransferCard request={request} />
                </li>
            ))}
        </ul>
    );
};
