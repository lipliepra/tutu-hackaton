import { type RuntimeStatuses } from '../../common/enums/statuses';
import { type ThunkActionBaseCommon } from '../../common/types/api';
import {
    type TNullable,
    type TRef,
} from '../../common/types/common';
import {
    type IFeaturedEvent,
    type TCategory,
} from '../../common/types/events';
import { type IRootState } from '../../common/types/store';
import { type IEventsRootState } from '../events/types';

/** Пропсы списка карточек в карусели событий. */
export interface IEventListProps {
    /** Ссылка на список для прокрутки и обновления состояния стрелок. */
    ref: TRef<HTMLUListElement>;
}

/** Пропсы карточки события в карусели. */
export interface IEventCardProps {
    /** Данные сеанса для отображения карточки и ссылки на страницу события. */
    event: IFeaturedEvent;
}

/** Содержимое поля `result` в ответе на `GET /api/main`. */
export interface IGetMainResult {
    /** Подборка событий в порядке, заданном сервером. */
    featuredEvents: Array<IFeaturedEvent>;
}

/** Состояние главной страницы в Redux. */
export interface IMainRootState {
    /** Статус загрузки подборки «Яркие события». */
    status: RuntimeStatuses;
    /** Полная подборка с сервера. При смене категории селектор фильтрует её без повторного запроса. */
    featuredEvents: Array<IFeaturedEvent>;
    /** Выбранная категория. Значение `null` соответствует фильтру «Все». */
    category: TNullable<TCategory>;
}

/** Состояние Redux после подключения модуля главной страницы. */
export interface IState extends IRootState {
    /** Данные главной страницы, доступные по ключу `state.main`. */
    main: IMainRootState;
    /** Выдача подключается при первом открытии раздела событий. */
    events?: IEventsRootState;
}

/** Тип Redux-экшенов главной страницы, получающих `dispatch` и `getState`. */
export type ThunkActionBase = ThunkActionBaseCommon<IState>;
