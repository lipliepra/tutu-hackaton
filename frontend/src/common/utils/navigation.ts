import {
    type NavigateFunction,
    type NavigateOptions,
    type To,
} from 'react-router';

let navigate: NavigateFunction | undefined;

export const setNavigation = (navigationFunc: NavigateFunction) => {
    navigate = navigationFunc;
};

export const navigation = (path: To, options?: NavigateOptions) => {
    navigate?.(path, options);
};
