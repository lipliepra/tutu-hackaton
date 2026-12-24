/** Расчёт времени до отправления обратного рейса. Все интервалы указаны в минутах. */
export interface IReturnTiming {
    endAt: string;
    delay: number;
    exit: number;
    transfer: number;
    boarding: number;
    required: number;
    earliest: string;
    departure: string;
    available: number;
    /** Запас времени. Отрицательное значение показывает, скольких минут не хватает. */
    margin: number;
}

/** Выбранные параметры маршрута для расчёта и оформления поездки. */
export interface ITripOptions {
    /** Заполняется только для подтверждённого трансфера. */
    service?: 'transfer';
    nights: number;
    /** Время отправления на событие в формате ЧЧ:ММ. */
    departure: string;
    /** Выбранное время обратного рейса в формате ЧЧ:ММ. */
    returnDeparture?: string;
    /** Индекс выбранного отеля в списке вариантов, начиная с нуля. */
    hotel: number;
}

/** Рейс в одну сторону с местными датой и временем отправления и прибытия. */
interface ILeg {
    departure: string;
    arrival: string;
    /** Стоимость проезда на одного человека в рублях. */
    price: number;
}

/** Проживание в отеле между событием и обратным рейсом. */
interface IStay {
    name: string;
    /** Время пешком от площадки до отеля в минутах. */
    walk: number;
    /** Стоимость одной ночи на человека в рублях. */
    rate: number;
    checkIn: string;
    checkOut: string;
}

/** Маршрут на событие и обратно с учётом пересадок и возможной ночёвки. */
export interface IItinerary {
    options: ITripOptions;
    mode: string;
    originTerminal: string;
    terminal: string;
    duration: number;
    connection: number;
    transfer: number;
    boarding: number;
    outbound: ILeg;
    inbound: ILeg;
    startAt: string;
    homeAt: string;
    atVenue: string;
    /** Расчёт для вечернего рейса. Может отсутствовать в старых бронированиях. */
    timing?: IReturnTiming;
    /** Минимальное время на вход на площадку в минутах. */
    entry?: number;
    eveningDeparture: string;
    eveningMargin: number;
    stay: IStay | null;
}
