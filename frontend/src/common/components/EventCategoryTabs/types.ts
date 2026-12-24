import {
    type TFunc,
    type TNullable,
} from '../../types/common';
import { type TCategory } from '../../types/events';

/** Фильтр категорий для подборки на главной и результатов поиска. */
export interface IEventCategoryTabsProps {
    /** Выбранная категория или null для вкладки «Все». */
    category: TNullable<TCategory>;
    /** Передаёт выбранную категорию странице, которая управляет списком. */
    onChange: TFunc<[TNullable<TCategory>]>;
}
