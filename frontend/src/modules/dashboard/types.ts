import {
    type FC,
    type SVGProps,
} from 'react';

import { type ITripOptions } from '../../common/types/itinerary';

/** Значения полей поиска до преобразования в параметры запроса. */
export type TSearchFields = {
    origin: string;
    destination: string;
    /** Даты в формате «26 декабря» или «Любая». */
    departureFrom: string;
    returnBy: string;
    people: string;
    /** Бюджет на всю группу. Пустая строка снимает ограничение. */
    budget: string;
    hasTicket: boolean;
    query: string;
};

/** Общий поиск и отдельные параметры редактируемой поездки. */
export type TDashboardState = TSearchFields & {
    trip?: TSearchFields;
};

/** Поля, у которых браузер возвращает строковое значение. */
export type TSearchField = Exclude<keyof TSearchFields, 'hasTicket'>;

/** Изменение значения одного поля поиска. */
export interface ISearchFieldChange {
    field: TSearchField;
    value: string;
}

/** Параметры, с которыми из выдачи открывается выбранная поездка. */
export interface ITripSelection {
    fields: TSearchFields;
    options?: Partial<ITripOptions>;
}

/** Вкладка сервиса в шапке поиска на главной. */
export interface IServiceTabProps {
    label: string;
    icon: FC<SVGProps<SVGSVGElement>>;
    selected?: boolean;
    badge?: string;
}

/** Данные из карточки события для планирования поездки. */
export interface ITripForm {
    /** Город мероприятия, недоступный для редактирования. */
    city: string;
    fields: TSearchFields;
    /** Дополнительные города посадки на подтверждённый трансфер. */
    stops?: Array<string>;
}

/** Параметры формы на главной, в выдаче или в карточке мероприятия. */
export interface IEventSearchProps {
    /** Информация о выбранном мероприятии и его трансфере. */
    trip?: ITripForm;
    /** На главной показываем только города, даты и бюджет. */
    compact?: boolean;
    /** На главной при отправке открывается выдача, на других страницах запускается их поиск. */
    onSearch?: () => void;
}

/** Подпись и обёртка одного поля формы. */
export interface ISearchFieldProps {
    label: string;
}

/** Выбор города или количества человек из списка. */
export interface ISearchSelectProps extends ISearchFieldProps {
    field: 'origin' | 'destination' | 'people';
    options: Array<string>;
}

/** Список городов отправления с учётом остановок трансфера. */
export interface IOriginFieldProps {
    trip?: ITripForm;
}

/** Город проведения мероприятия. В общем поиске его выбирает пользователь. */
export interface IDestinationFieldProps {
    city?: string;
}

/** Дата отправления или крайняя дата возвращения. */
export interface IDateFieldProps {
    field: 'departureFrom' | 'returnBy';
}

/** Параметры кнопки поиска или расчёта поездки. */
export interface ISearchButtonProps {
    isTrip: boolean;
    prefetch: boolean;
}

/** Наличие входных билетов у всех участников поездки. */
export interface ITicketSwitchProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
}
