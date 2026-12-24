import { type ITripDocument } from '../types';

export const getLabels = (kind: ITripDocument['kind']) => {
    if (kind === 'event') {
        return {
            start: 'Начало',
            end: 'Окончание',
            people: 'Зрителей',
        };
    }

    if (kind === 'hotel') {
        return {
            start: 'Заселение',
            end: 'Выезд',
            people: 'Гостей',
        };
    }

    return {
        start: 'Отправление',
        end: 'Прибытие',
        people: 'Пассажиров',
    };
};
