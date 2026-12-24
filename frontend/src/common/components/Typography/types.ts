import {
    type TextPatterns,
    type TextTags,
} from '../../enums/common';

/** Текст с заданным HTML-тегом и оформлением. */
export interface ITypographyProps {
    /** Идентификатор элемента, например для ссылки через aria-labelledby. */
    id?: string;
    /** Основа атрибута data-test-id с суффиксом Text. */
    dataTestId?: string;
    /** Стиль текста. По умолчанию используется основной шрифт. */
    pattern?: TextPatterns;
    /** HTML-тег, по умолчанию div. */
    tagName?: TextTags;
    /** Дополнительный CSS-класс. */
    className?: string;
}
