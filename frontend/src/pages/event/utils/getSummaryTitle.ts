export const getSummaryTitle = (missed: boolean, flight: boolean, nights: number) => {
    if (missed) {
        return `После события вы не успеваете на последний ${flight
            ? 'самолёт'
            : 'автобус'}`;
    }
    if (nights === 1) return 'Вернуться можно на следующий день';

    if (nights === 2) return 'Вернуться можно через два дня';

    return 'Можно остаться до конца и вернуться без ночёвки';
};
