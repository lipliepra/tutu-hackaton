import {
    type FC,
    useLayoutEffect,
    useRef,
    useState,
} from 'react';

import ChevronLeft from '../../../../common/assets/icons/chevronLeft.svg';
import ChevronRight from '../../../../common/assets/icons/chevronRight.svg';
import styles from '../../index.module.scss';
import { EventList } from './EventList';

export const EventCarousel: FC = () => {
    const track = useRef<HTMLUListElement>(null);

    const [canGoBack, setCanGoBack] = useState(false);
    const [canGoForward, setCanGoForward] = useState(false);

    useLayoutEffect(() => {
        const list = track.current;

        if (!list) return;

        const updateArrows = () => {
            setCanGoBack(list.scrollLeft > 1);
            setCanGoForward(list.scrollLeft + list.clientWidth < list.scrollWidth - 1);
        };

        updateArrows();

        list.addEventListener('scroll', updateArrows);
        window.addEventListener('resize', updateArrows);

        return () => {
            list.removeEventListener('scroll', updateArrows);
            window.removeEventListener('resize', updateArrows);
        };
    }, []);

    const scrollHandler = (direction: number) => {
        const list = track.current;

        if (list) list.scrollBy({ left: direction * list.clientWidth });
    };

    return (
        <div className={styles.carousel}>
            <EventList ref={track} />

            <button
                aria-label='Предыдущие события'
                className={styles.previous}
                disabled={!canGoBack}
                onClick={() => { scrollHandler(-1); }}
                type='button'
            >
                <ChevronLeft aria-hidden='true' />
            </button>

            <button
                aria-label='Следующие события'
                className={styles.next}
                disabled={!canGoForward}
                onClick={() => { scrollHandler(1); }}
                type='button'
            >
                <ChevronRight aria-hidden='true' />
            </button>
        </div>
    );
};
