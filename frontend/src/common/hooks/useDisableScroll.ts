import { useEffect } from 'react';

import { type TFunc } from '../types/common';

const SCROLL_HIDDEN_CLASSNAME = 'scroll-hidden';

/** Блокирует прокрутку страницы на время просмотра документа. */
export const useDisableScroll: TFunc<[boolean]> = (isDisabledScroll) => {
    useEffect(() => {
        if (isDisabledScroll) {
            document.body.classList.add(SCROLL_HIDDEN_CLASSNAME);
        } else {
            document.body.classList.remove(SCROLL_HIDDEN_CLASSNAME);
        }

        return () => {
            document.body.classList.remove(SCROLL_HIDDEN_CLASSNAME);
        };
    }, [isDisabledScroll]);
};
