import { type RuntimeStatuses } from '../../common/enums/statuses';
import { type ThunkActionBaseCommon } from '../../common/types/api';
import { type TNullable } from '../../common/types/common';
import {
    type IEventSearchItem,
    type TCategory,
} from '../../common/types/events';
import { type IRootState } from '../../common/types/store';
import { type TSearchFields } from '../../modules/dashboard/redux/dashboardSlice';
import { type FORMATS } from './constants';

/** Фильтр выдачи по длительности или дням поездки. */
export type TTripFormat = typeof FORMATS[number]['value'];

/** Данные поиска, полученные от GET /api/events. */
export interface IGetEventsResult {
    /** События с рассчитанными поездками в порядке выдачи сервера. */
    list: Array<IEventSearchItem>;
}

/** Состояние выдачи. Сохраняется, пока открыта карточка мероприятия. */
export interface IEventsRootState extends IGetEventsResult {
    /** Статус последнего запроса выдачи. */
    status: RuntimeStatuses;
    /** Значение null показывает все категории. */
    category: TNullable<TCategory>;
    /** Выбранный формат поездки. */
    format?: TTripFormat;
    /** Параметры на момент поиска, независимо от последующих правок формы. */
    submittedSearch?: TSearchFields;
}

/** Состояние Redux с подключённой выдачей. */
export interface IState extends IRootState {
    /** Данные страницы по ключу state.events. */
    events: IEventsRootState;
}

/** Тип асинхронных экшенов выдачи. */
export type ThunkActionBase = ThunkActionBaseCommon<IState>;
