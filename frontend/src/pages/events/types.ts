import { type RuntimeStatuses } from '../../common/enums/statuses';
import { type ThunkActionBaseCommon } from '../../common/types/api';
import { type TNullable } from '../../common/types/common';
import {
    type IEventSearchItem,
    type TCategory,
} from '../../common/types/events';
import { type IRootState } from '../../common/types/store';
import { type TSearchFields } from '../../modules/dashboard/types';
import { type FORMATS } from './constants';

/** Фильтр выдачи по длительности или дням поездки. */
export type TTripFormat = typeof FORMATS[number]['value'];

/** Данные поиска, полученные от GET /api/events. */
export interface IGetEventsResult {
    /** События с рассчитанными поездками в порядке выдачи сервера. */
    list: Array<IEventSearchItem>;
}

/** Изменение одного ограничения, проверенное по результатам поиска. */
export type TSearchSuggestion = 'category' | 'departureFrom' | 'returnBy' | 'format' | 'edit' | 'error' | number;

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
    /** Последний расчёт для карточек на главной после выхода из поиска. */
    lastSearch?: {
        fields: TSearchFields;
        list: Array<IEventSearchItem>;
    };
    /** Минимальный бюджет или фильтр, который можно снять. */
    suggestion?: TSearchSuggestion;
}

/** Состояние Redux с подключённой выдачей. */
export interface IState extends IRootState {
    /** Данные страницы по ключу state.events. */
    events: IEventsRootState;
}

/** Тип асинхронных экшенов выдачи. */
export type ThunkActionBase = ThunkActionBaseCommon<IState>;
