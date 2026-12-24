import { type IGroupTransfer } from '../../../common/types/trips';

export const getTransferTitle = (status: IGroupTransfer['status'], urgent: boolean) => {
    if (status === 'declined') return 'Перевозчик не подтвердил трансфер';
    if (status === 'confirmed') return 'Перевозчик подтвердил трансфер';

    return urgent
        ? 'Трансфер от площадки'
        : 'Трансфер на событие';
};
