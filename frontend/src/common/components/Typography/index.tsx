import { createElement } from 'react';
import cn from 'classnames';

import {
    TextPatterns,
    TextTags,
} from '../../enums/common';
import { type CFC } from '../../types/common';
import { type ITypographyProps } from './types';
import './index.scss';

export const Typography: CFC<ITypographyProps> = ({
    children,
    id,
    dataTestId,
    tagName = TextTags.Div,
    pattern = TextPatterns.Primary,
    className = '',
}) => {
    if (!children) return null;

    return createElement(tagName, {
        ...(dataTestId && { 'data-test-id': `${dataTestId}Text` }),
        id,
        className: cn(pattern !== TextPatterns.Inherit && `tutu-text-${pattern}`, className),
    }, children);
};
