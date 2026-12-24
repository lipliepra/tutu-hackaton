import { type IGroupTransfer } from '../../../common/types/trips';

export const getTransferToggleLabel = (route: IGroupTransfer, expanded: boolean) => {
    if (expanded) return 'Свернуть';

    if (route.myRequest) return 'Моя заявка';

    return route.status === 'collecting'
        ? 'Запросить трансфер'
        : 'Остановки';
};
