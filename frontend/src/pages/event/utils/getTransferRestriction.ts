import { type IGroupTransfer } from '../../../common/types/trips';
import { type TPlanParams } from '../types';

/** Даты посадки и прибытия по местному времени остановки. */
export const getTransferRestriction = (
    stop: IGroupTransfer['stops'][number] | undefined,
    dates: Pick<TPlanParams, 'departureFrom' | 'returnBy'>,
) => {
    if (!stop) return null;

    const {
        departureFrom,
        returnBy,
    } = dates;

    if (returnBy && stop.homeAt.slice(0, 10) > returnBy) {
        return 'Трансфер вернётся позже указанной даты. Измените дату возвращения.';
    }

    if (departureFrom && stop.pickupAt.slice(0, 10) < departureFrom) {
        return 'Трансфер отправляется раньше указанной даты. Измените дату выезда.';
    }

    return null;
};
