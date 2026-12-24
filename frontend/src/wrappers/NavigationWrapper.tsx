import { useLayoutEffect } from 'react';
import { useNavigate } from 'react-router';

import { setNavigation } from '../common/utils/navigation';
import { type CFC } from '../common/types/common';

export const NavigationWrapper: CFC = ({ children }) => {
    const navigate = useNavigate();

    useLayoutEffect(() => { setNavigation(navigate); }, []);

    return children;
};
