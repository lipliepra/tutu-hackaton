import {
    addMinutes,
    format,
    parseISO,
} from 'date-fns';

import { type IEventSearchItem } from '../../../common/types/events';
import { type IItinerary } from '../../../common/types/itinerary';
import { formatNightCount } from '../../../common/utils/formatTravel';
import { FLIGHT_ORIGIN } from '../constants';
import {
    type IDocumentPoint,
    type ITripDocument,
} from '../types';

const createDocumentPoint = (time: string, detail: string): IDocumentPoint => ({
    time,
    detail,
});

const shiftTime = (time: string, minutes: number) => format(addMinutes(parseISO(time), minutes), 'yyyy-MM-dd\'T\'HH:mm');

const getDestinationDocuments = (trip: IEventSearchItem, route: IItinerary) => {
    const {
        city,
        venue,
        people,
    } = trip;

    const {
        outbound,
        inbound,
        mode,
        transfer,
        boarding,
        terminal,
        stay,
    } = route;

    const documents: Array<ITripDocument> = [];

    if (mode === 'Самолёт') {
        documents.push({
            kind: 'transfer',
            title: 'Трансфер к площадке',
            subject: `${city} · Из аэропорта`,
            start: createDocumentPoint(outbound.arrival, terminal),
            end: createDocumentPoint(route.atVenue, venue),
        });
    }

    if (stay) {
        documents.push({
            kind: 'hotel',
            title: 'Ваучер отеля',
            subject: stay.name,
            start: createDocumentPoint(stay.checkIn, `${city} · Стандартный номер`),
            end: createDocumentPoint(stay.checkOut, formatNightCount(route.options.nights)),
            cost: trip.accommodationPrice * people,
        });
    }

    if (mode === 'Самолёт') {
        documents.push({
            kind: 'transfer',
            title: 'Трансфер в аэропорт',
            subject: `${city} · В аэропорт`,
            start: createDocumentPoint(shiftTime(inbound.departure, -boarding - transfer), stay
                ? `Отель «${stay.name}»`
                : venue),
            end: createDocumentPoint(shiftTime(inbound.departure, -boarding), terminal),
        });
    }

    return documents;
};

export const getTripDocuments = (trip: IEventSearchItem) => {
    const {
        origin,
        city,
        venue,
        route,
        people,
    } = trip;

    const end = `${trip.date}T${trip.endTime}`;
    const documents: Array<ITripDocument> = [];

    if (!trip.hasTicket) {
        documents.push({
            kind: 'event',
            title: 'Билет на мероприятие',
            subject: trip.title,
            start: createDocumentPoint(`${trip.date}T${trip.time}`, `${city} · ${venue}`),
            end: createDocumentPoint(trip.endTime < trip.time
                ? shiftTime(end, 1440)
                : end, 'Время местное'),
            cost: trip.price * people,
        });
    }

    if (!route) return documents;

    const {
        outbound,
        inbound,
        originTerminal,
        terminal,
        mode,
        connection,
    } = route;

    const kind = mode === 'Самолёт'
        ? 'flight'
        : 'bus';

    const from = connection
        ? FLIGHT_ORIGIN
        : origin;

    const destination = `${city} · ${terminal}`;
    const busStation = `${origin}, автовокзал`;

    if (connection) {
        documents.push({
            kind: 'bus',
            title: 'Автобус в аэропорт',
            subject: `${origin} → Кольцово`,
            start: createDocumentPoint(route.startAt, busStation),
            end: createDocumentPoint(shiftTime(route.startAt, connection), originTerminal),
        });
    }

    documents.push({
        kind,
        title: `${mode} туда`,
        subject: `${from} → ${city}`,
        start: createDocumentPoint(outbound.departure, originTerminal),
        end: createDocumentPoint(outbound.arrival, destination),
        cost: outbound.price * people,
    });

    documents.push(...getDestinationDocuments(trip, route));

    documents.push({
        kind,
        title: `${mode} обратно`,
        subject: `${city} → ${from}`,
        start: createDocumentPoint(inbound.departure, destination),
        end: createDocumentPoint(inbound.arrival, originTerminal),
        cost: inbound.price * people,
    });

    if (connection) {
        documents.push({
            kind: 'bus',
            title: 'Автобус из аэропорта',
            subject: `Кольцово → ${origin}`,
            start: createDocumentPoint(shiftTime(route.homeAt, -connection), originTerminal),
            end: createDocumentPoint(route.homeAt, busStation),
        });
    }

    return documents;
};
