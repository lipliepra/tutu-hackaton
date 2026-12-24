import { type IEventResult } from '../../pages/event/types';

/** Сеанс, после которого последний автобус уходит слишком рано. */
export const concert = {
    event: {
        id: 'dora',
        title: 'Дора',
        category: 'concerts',
        city: 'Екатеринбург',
        venue: 'МТС Live Холл',
        time: '19:00',
        price: 1500,
        oldPrice: 2000,
        imageUrl: '/api/images/dora.webp',
        endTime: '22:00',
        date: '2026-12-26',
    },
    groupTransfer: {
        status: 'collecting',
        price: null,
        minPassengers: 45,
        estimatedPrice: 1200,
        decisionBy: '2026-12-25T18:00',
        timing: {
            endAt: '2026-12-26T22:00',
            delay: 0,
            exit: 10,
            transfer: 5,
            boarding: 5,
            required: 20,
            earliest: '2026-12-26T22:20',
            departure: '2026-12-26T22:30',
            available: 30,
            margin: 10,
        },
        atVenue: '2026-12-26T18:15',
        fromVenue: '2026-12-26T22:30',
        stops: [
            {
                city: 'Нижний Тагил',
                duration: 180,
                passengers: 18,
                pickupAt: '2026-12-26T15:15',
                homeAt: '2026-12-27T01:30',
            },
            {
                city: 'Невьянск',
                duration: 120,
                passengers: 12,
                pickupAt: '2026-12-26T16:15',
                homeAt: '2026-12-27T00:30',
            },
            {
                city: 'Верх-Нейвинский',
                duration: 90,
                passengers: 5,
                pickupAt: '2026-12-26T16:45',
                homeAt: '2026-12-27T00:00',
            },
            {
                city: 'Исеть',
                duration: 45,
                passengers: 7,
                pickupAt: '2026-12-26T17:30',
                homeAt: '2026-12-26T23:15',
            },
        ],
        myRequest: null,
    },
    budget: null,
    plan: {
        origin: 'Нижний Тагил',
        people: 1,
        hasTicket: false,
        route: {
            options: {
                departure: '15:45',
                returnDeparture: '08:00',
                nights: 1,
                hotel: 0,
            },
            mode: 'Автобус',
            terminal: 'Северный автовокзал',
            originTerminal: 'Нижний Тагил, автовокзал',
            duration: 138,
            connection: 0,
            transfer: 30,
            boarding: 10,
            startAt: '2026-12-26T15:45',
            outbound: {
                departure: '2026-12-26T15:45',
                arrival: '2026-12-26T18:03',
                price: 640,
            },
            atVenue: '2026-12-26T18:33',
            inbound: {
                departure: '2026-12-27T08:00',
                arrival: '2026-12-27T10:18',
                price: 630,
            },
            homeAt: '2026-12-27T10:18',
            eveningDeparture: '22:40',
            eveningMargin: -10,
            timing: {
                endAt: '2026-12-26T22:00',
                delay: 0,
                exit: 10,
                transfer: 30,
                boarding: 10,
                required: 50,
                earliest: '2026-12-26T22:50',
                departure: '2026-12-26T22:40',
                available: 40,
                margin: -10,
            },
            entry: 15,
            stay: {
                name: 'Уральский двор',
                rate: 2200,
                walk: 20,
                checkIn: '2026-12-26T22:30',
                checkOut: '2026-12-27T06:50',
            },
        },
        transportPrice: 1270,
        accommodationPrice: 2200,
        returnDate: '2026-12-27',
        totalPrice: 4970,
    },
    choices: {
        departures: [
            '11:00',
            '13:15',
            '15:45',
        ],
        returns: [
            '08:00',
            '12:30',
        ],
        formats: [
            {
                nights: 0,
                options: {
                    departure: '15:45',
                    returnDeparture: '22:40',
                    nights: 0,
                    hotel: 0,
                },
                issue: {
                    code: 'MISSED_RETURN',
                    message: 'Не хватает 10 мин до рейса в 22:40',
                },
                homeAt: null,
                totalPrice: null,
            },
            {
                nights: 1,
                options: {
                    departure: '15:45',
                    returnDeparture: '08:00',
                    nights: 1,
                    hotel: 0,
                },
                issue: null,
                homeAt: '2026-12-27T10:18',
                totalPrice: 4970,
            },
            {
                nights: 2,
                options: {
                    departure: '15:45',
                    returnDeparture: '16:00',
                    nights: 2,
                    hotel: 0,
                },
                issue: null,
                homeAt: '2026-12-28T18:18',
                totalPrice: 7170,
            },
        ],
        hotels: [
            {
                name: 'Уральский двор',
                rate: 2200,
                walk: 20,
                issue: null,
            },
            {
                name: 'Вид на Исеть',
                rate: 3100,
                walk: 10,
                issue: null,
            },
        ],
    },
    issue: null,
} satisfies IEventResult;

/** Перелёт с пересадкой в Кольцово и возвращением на следующий день. */
export const flight = {
    event: {
        id: 'the-neighbourhood',
        title: 'The Neighbourhood',
        category: 'concerts',
        city: 'Алматы',
        venue: 'Алматы Арена',
        time: '18:30',
        price: 1600,
        imageUrl: '/api/images/live-concert.webp',
        endTime: '20:30',
        date: '2027-01-01',
    },
    groupTransfer: null,
    budget: null,
    plan: {
        origin: 'Нижний Тагил',
        people: 1,
        hasTicket: false,
        route: {
            options: {
                departure: '12:00',
                returnDeparture: '23:35',
                nights: 0,
                hotel: 0,
            },
            mode: 'Самолёт',
            terminal: 'Аэропорт Алматы',
            originTerminal: 'Екатеринбург, аэропорт Кольцово',
            duration: 180,
            connection: 150,
            transfer: 55,
            boarding: 90,
            startAt: '2027-01-01T08:00',
            outbound: {
                departure: '2027-01-01T12:00',
                arrival: '2027-01-01T15:00',
                price: 8900,
            },
            atVenue: '2027-01-01T15:55',
            inbound: {
                departure: '2027-01-01T23:35',
                arrival: '2027-01-02T02:35',
                price: 8900,
            },
            homeAt: '2027-01-02T05:35',
            eveningDeparture: '23:35',
            eveningMargin: 30,
            timing: {
                endAt: '2027-01-01T20:30',
                delay: 0,
                exit: 10,
                transfer: 55,
                boarding: 90,
                required: 155,
                earliest: '2027-01-01T23:05',
                departure: '2027-01-01T23:35',
                available: 185,
                margin: 30,
            },
            entry: 15,
            stay: null,
        },
        transportPrice: 17800,
        accommodationPrice: 0,
        returnDate: '2027-01-02',
        totalPrice: 19400,
    },
    choices: null,
    issue: null,
} satisfies IEventResult;

export const trip = {
    ...concert.event,
    ...concert.plan,
};

export const booking = {
    trip,
    bookingId: 'order-1',
    budget: 5000,
};

export const request = {
    city: trip.origin,
    people: 1,
};

export const transfer = concert.groupTransfer;

export const fields = {
    origin: trip.origin,
    people: 1,
};

export const source = {
    id: trip.id,
    bookingId: null,
    backTo: '/',
    label: 'На главную',
    auto: true,
};
