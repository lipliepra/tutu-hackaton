export const getDestinationLabel = (direct: boolean, flight: boolean) => {
    if (direct) return 'До места посадки';

    return flight
        ? 'До аэропорта'
        : 'До автовокзала';
};
