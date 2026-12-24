import { useEffect } from 'react';
import { useLocation } from 'react-router';

import { Header } from '../modules/Header';
import { type CFC } from '../../../common/types/common';

export const Layout: CFC = ({ children }) => {
    const location = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location]);

    return (
        <div className='layout'>
            <Header />

            <div
                className='container'
                id='container'
            >
                {children}
            </div>
        </div>
    );
};
