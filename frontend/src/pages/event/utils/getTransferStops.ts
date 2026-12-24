import { type IGroupTransfer } from '../../../common/types/trips';

export const getTransferStops = (transfer: IGroupTransfer, venue: string, returning: boolean) => {
    const stops = transfer.stops.map((stop) => ({
        name: stop.city,
        time: returning
            ? stop.homeAt
            : stop.pickupAt,
        count: stop.passengers,
    }));

    const points = [
        ...stops,
        {
            name: venue,
            time: returning
                ? transfer.fromVenue
                : transfer.atVenue,
            count: null,
        },
    ];

    return returning
        ? points.reverse()
        : points;
};
