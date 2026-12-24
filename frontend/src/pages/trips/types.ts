import { type RuntimeStatuses } from '../../common/enums/statuses';
import { type ThunkActionBaseCommon } from '../../common/types/api';
import { type IFeaturedEvent } from '../../common/types/events';
import { type IRootState } from '../../common/types/store';
import {
    type IBooking,
    type IGroupTransfer,
    type ITransferRequest,
} from '../../common/types/trips';

/** Заявка пользователя с событием и текущим решением перевозчика. */
export interface ITripTransferRequest extends ITransferRequest, Pick<IGroupTransfer, 'status' | 'price'> {
    /** Сеанс, на который запрошен трансфер. */
    event: IFeaturedEvent;
    /** Срок решения из карточки события, если удалось его получить. */
    decisionBy?: string;
}

/** Пропсы карточки заявки на трансфер. */
export interface ITransferCardProps {
    /** Заявка с городом посадки и числом пассажиров. */
    request: ITripTransferRequest;
}

/** Содержимое поля result в ответе на GET /api/trips. */
export interface IGetTripsResult {
    /** Оформленные поездки в порядке выдачи сервера. */
    list: Array<IBooking>;
    /** Заявки отображаются отдельно от оформленных поездок. */
    transferRequests: Array<ITripTransferRequest>;
}

/** Состояние страницы «Мои поездки» в Redux. */
export interface ITripsRootState extends IGetTripsResult {
    /** Статус загрузки поездок и заявок. */
    status: RuntimeStatuses;
}

/** Состояние Redux после подключения страницы «Мои поездки». */
export interface IState extends IRootState {
    /** Данные страницы по ключу state.trips. */
    trips: ITripsRootState;
}

/** Тип асинхронных экшенов страницы «Мои поездки». */
export type ThunkActionBase = ThunkActionBaseCommon<IState>;
