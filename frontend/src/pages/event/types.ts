import { type Ref } from 'react';

import { type RuntimeStatuses } from '../../common/enums/statuses';
import { type ThunkActionBaseCommon } from '../../common/types/api';
import { type TFunc } from '../../common/types/common';
import {
    type IEventSearchItem,
    type IFeaturedEvent,
} from '../../common/types/events';
import {
    type IItinerary,
    type IReturnTiming,
    type ITripOptions,
} from '../../common/types/itinerary';
import { type IRootState } from '../../common/types/store';
import {
    type IGroupTransfer,
    type ITransferRequest,
} from '../../common/types/trips';
import {
    type getTripParams,
    type ITripSelection,
} from '../../modules/dashboard/getTripParams';
import { type TSearchFields } from '../../modules/dashboard/types';

/** Вызывается при явном расчёте для перевода фокуса на результат. */
export interface IPlanFormProps {
    onCalculate: TFunc;
}

/** Причина недоступности варианта поездки. */
export interface IIssue {
    code: string;
    excess?: number;
    message: string;
}

/** Доступные рейсы, отели и варианты возвращения с расчётом за группу. */
export interface IChoices {
    departures: Array<string>;
    returns: Array<string>;
    hotels: Array<{ name: string; rate: number; walk: number; issue: IIssue | null }>;
    formats: Array<{ nights: number; options: ITripOptions } & (
        { issue: IIssue; totalPrice: null; homeAt: null }
        | { issue: null; totalPrice: number; homeAt: string }
    )>;
}

/** Ответ GET /api/events/{id} для просмотра события, расчёта или оформленного заказа. */
export interface IEventResult {
    event: IFeaturedEvent;
    plan: Omit<IEventSearchItem, keyof IFeaturedEvent> | null;
    choices: IChoices | null;
    issue: IIssue | null;
    timing?: IReturnTiming;
    groupTransfer: IGroupTransfer | null;
    budget: number | null;
}

/** Отправленные параметры расчёта, включая явно выбранные рейсы и проживание. */
export type TPlanParams = ReturnType<typeof getTripParams> & Partial<ITripOptions>;

/** Данные перехода из подборки, выдачи или раздела «Мои поездки». */
export interface IEventLocationState {
    fromFeatured?: boolean;
    suggestedOrigin?: string;
    fromSearch?: boolean;
    transferRequest?: ITransferRequest;
}

/** Данные маршрута и последнего поиска на момент открытия события. */
export interface ISourceParams {
    id: string;
    search: string;
    state: IEventLocationState | null;
    selection?: ITripSelection;
}

/** Параметры открытия карточки и возврата на исходную страницу. */
export interface IEventSource {
    id: string;
    bookingId: string | null;
    backTo: string;
    label: string;
    fields?: TSearchFields;
    options?: Partial<ITripOptions>;
    openRequest?: boolean;
    auto?: boolean;
    suggestedOrigin?: string;
}

/** Ошибка загрузки или расчёта. Для ответа 404 показывается страница «Не найдено». */
export interface IEventError {
    status?: number;
    message?: string;
}

/** Контакты для проверки формы. В запрос бронирования не включаются. */
export interface IBookingContacts {
    name: string;
    phone: string;
    email: string;
}

/** Изменение одного поля контактной формы. */
export interface IContactFieldChange {
    field: keyof IBookingContacts;
    value: string;
}

/** Состояние карточки мероприятия в Redux. */
export interface IEventRootState {
    /** Исходная ссылка и контекст перехода. */
    source: IEventSource | null;
    /** Отсутствие параметров означает просмотр события без расчёта. */
    params?: TPlanParams;
    /** Последний успешный ответ сохраняется во время перерасчёта. */
    data: IEventResult | null;
    /** Отображаемый расчёт соответствует явно выбранному варианту поездки. */
    isExplicit: boolean;
    /** Активный план или сбор на трансфер. При исчезновении варианта требуется новый выбор. */
    selection: 'trip' | 'transfer' | 'missing';
    /** Открытая пользователем форма оформления или заявки. */
    panel: 'contacts' | 'request' | null;
    /** Новый лимит, явно подтверждённый для текущего расчёта. */
    acceptedPrice?: number;
    /** После неопределённого ответа нельзя повторять запись до сверки заявки. */
    checkingTransfer?: boolean;
    status: RuntimeStatuses;
    error?: IEventError;
    /** Значения полей до оформления или выхода из карточки. */
    contacts: IBookingContacts;
    /** Показываем ошибки полей после первой попытки отправить форму. */
    validateContacts: boolean;
    /** Состояние оформления заказа отдельно от расчёта. */
    bookingStatus: RuntimeStatuses;
    /** Состояние подачи или отзыва заявки. */
    transferStatus: RuntimeStatuses;
    /** Выбранная остановка и введённое количество пассажиров. */
    transferCity?: string;
    transferPeople?: string;
}

/** Состояние Redux с подключённой карточкой. */
export interface IState extends IRootState {
    event: IEventRootState;
}

/** Тип асинхронных экшенов карточки. */
export type ThunkActionBase = ThunkActionBaseCommon<IState>;

/** Строка расшифровки стоимости или времени поездки. */
export interface IDetailRowProps {
    label: string;
    value: string;
    className?: string;
}

/** Место и местное время начала или окончания услуги. */
export interface IDocumentPoint {
    detail: string;
    time: string;
}

/** Билет или ваучер одной услуги в оформленной поездке. */
export interface ITripDocument {
    kind: 'bus' | 'flight' | 'transfer' | 'event' | 'hotel';
    title: string;
    subject: string;
    start: IDocumentPoint;
    end: IDocumentPoint;
    cost?: number;
}

/** Пропсы ссылки на поездку или приглашения на трансфер. */
export interface IShareTripProps {
    id: string;
    fields: TSearchFields;
    options?: ITripOptions;
    /** Открыть форму заявки у приглашённого пассажира. */
    invite?: boolean;
}

/** Результат попытки скопировать ссылку. */
export type TShareStatus = 'copied' | 'manual';

/** Данные билета или ваучера для просмотра и экспорта. */
export interface ITripDocumentProps {
    ref?: Ref<SVGSVGElement>;
    ticket: ITripDocument;
    number: string;
    people: number;
}

/** Карточка документа в списке билетов и ваучеров. */
export interface IDocumentCardProps {
    ticket: ITripDocument;
    onOpen: () => void;
}

/** Пропсы модального окна с билетом и кнопкой скачивания. */
export interface IDocumentPreviewProps extends Omit<ITripDocumentProps, 'ref'> {
    onClose: () => void;
}

/** Подпись и время одной точки маршрута на билете. */
export interface ITicketPointProps {
    label: string;
    point: IDocumentPoint;
    y: number;
}

/** Время мероприятия и основные точки маршрута для краткой сводки. */
export interface ITripFactsProps {
    trip: Pick<IEventSearchItem, 'origin' | 'time' | 'endTime'>;
    route: IItinerary;
}

/** Расчёт времени для пропущенного вечернего рейса. */
export interface IMissedConnectionProps {
    route: IItinerary;
}

/** Расписание мероприятия и время на дорогу от площадки. */
export interface IVenueProps {
    trip: Pick<IEventSearchItem, 'venue' | 'time' | 'endTime' | 'title'>;
    route: IItinerary;
}

/** Данные для расчёта стоимости проезда и проживания всей группы. */
export interface IRouteCostProps extends Pick<IEventSearchItem, 'people' | 'accommodationPrice'> {
    route: IItinerary;
}

/** Событие без междугороднего маршрута. */
export interface ILocalEventProps {
    trip: IEventSearchItem;
}

/** Вариант возвращения для кнопки выбора формата поездки. */
export interface ITripFormatProps {
    option: IChoices['formats'][number];
}

/** Стоимость или причина недоступности и признак ручного выбора рейса. */
export interface IFormatInfoProps extends ITripFormatProps {
    selected: boolean;
}

/** Пропсы расчёта запаса времени до обратного рейса. */
export interface IReturnCalculationProps {
    timing: IReturnTiming;
    direct: boolean;
    flight: boolean;
}

/** Параметры маршрута и доступные варианты рейсов и отелей. */
export interface IItineraryProps {
    trip: IEventSearchItem;
    route: IItinerary;
    choices?: IChoices | null;
}

/** Сведения о проживании и доступные отели для выбранного маршрута. */
export interface ILodgingProps {
    route: IItinerary;
}

/** Пропсы выбора рейса для одного направления. */
export interface ILegSelectProps {
    route: IItinerary;
    /** Направление рейса, для которого выбирается время отправления. */
    leg: 'outbound' | 'inbound';
}

/** Участок маршрута с городами, терминалами и временем в пути. */
export interface IRouteLegProps extends ILegSelectProps {
    trip: Pick<IEventSearchItem, 'city' | 'origin'>;
}

/** Пропсы выбора отеля для поездки с ночёвкой. */
export interface IHotelSelectProps {
    /** Предложенные отели с тарифами и причинами недоступности. */
    hotels: IChoices['hotels'];
    /** Параметры маршрута с индексом выбранного отеля. */
    options: ITripOptions;
}

/** Подсказка о посадке и заявке в зависимости от раскрытия трансфера. */
export interface ITransferPickupProps {
    expanded: boolean;
}

/** Пропсы заголовка трансфера и кнопки раскрытия заявки. */
export interface ITransferHeaderProps {
    expanded: boolean;
    onToggle: () => void;
}

/** Остановки в порядке следования автобуса для выбранного направления. */
export interface ITransferStopsProps {
    returning: boolean;
}
