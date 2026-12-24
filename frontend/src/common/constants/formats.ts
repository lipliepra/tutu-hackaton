export const priceFormat = new Intl.NumberFormat('ru-RU', { useGrouping: true });

export const dateFormat = new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
});

export const dateWithYearFormat = new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
});
