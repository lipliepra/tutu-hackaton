import {
    type FC,
    type PropsWithChildren,
    type RefObject,
} from 'react';

/** Функциональный компонент с дочерними элементами */
export type CFC<P = unknown> = FC<PropsWithChildren<P>>;

/** Функция с определенными аргументами и возвращаемым значением */
export type TFunc<Args extends Array<unknown> = Array<never>, Return = void> = (...args: Args) => Return;

/** Ссылка на DOM-элемент */
export type TRef<T = HTMLDivElement> = RefObject<TNullable<T>>;

/** Значение, которое может быть либо заданным типом, либо null */
export type TNullable<T> = (T | null);
