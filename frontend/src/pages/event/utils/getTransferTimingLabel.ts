import { type IReturnTiming } from '../../../common/types/itinerary';

export const getTransferTimingLabel = ({
    exit,
    transfer,
    boarding,
    margin,
    delay,
}: IReturnTiming) => `Выход ${exit} мин, до автобуса ${transfer} мин, посадка ${boarding} мин. Запас ${margin} мин.${delay
    ? ` Учтена задержка ${delay} мин.`
    : ''}`;
