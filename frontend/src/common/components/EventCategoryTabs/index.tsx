import { type FC } from 'react';

import { CATEGORIES } from '../../constants/categories';
import { type TCategory } from '../../types/events';
import { type IEventCategoryTabsProps } from './types';
import styles from './index.module.scss';

export const EventCategoryTabs: FC<IEventCategoryTabsProps> = ({
    category,
    onChange,
}) => (
    <div
        aria-label='Категории событий'
        className={styles.filters}
        role='group'
    >
        <button
            aria-pressed={category === null}
            onClick={() => { onChange(null); }}
            type='button'
        >
            Все
        </button>

        {(Object.keys(CATEGORIES) as Array<TCategory>).map((key) => {
            const {
                label,
                Icon,
            } = CATEGORIES[key];

            return (
                <button
                    aria-pressed={category === key}
                    key={key}
                    onClick={() => { onChange(key); }}
                    type='button'
                >
                    <Icon aria-hidden='true' />

                    {label}
                </button>
            );
        })}
    </div>
);
