export const FORMATS = [
    {
        label: 'Любой', value: undefined,
    },
    {
        label: 'На вечер', value: 'evening',
    },
    {
        label: 'На выходные', value: 'weekend',
    },
    {
        label: 'С ночёвкой', value: 'overnight',
    },
] as const;

export const SUGGESTIONS = {
    departureFrom: 'Снять ограничение по выезду',
    returnBy: 'Снять ограничение по возвращению',
    format: 'Показать все форматы',
    category: 'Показать все категории',
    edit: 'Изменить условия',
};
