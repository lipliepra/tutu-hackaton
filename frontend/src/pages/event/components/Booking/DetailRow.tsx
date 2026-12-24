import { type FC } from 'react';

import { Typography } from '../../../../common/components/Typography';
import { INLINE_TEXT_PROPS } from '../../../../common/constants/typography';
import { type IDetailRowProps } from '../../types';

export const DetailRow: FC<IDetailRowProps> = ({
    label,
    value,
    className,
}) => (
    <div className={className}>
        <dt>
            <Typography {...INLINE_TEXT_PROPS}>{label}</Typography>
        </dt>

        <dd>
            <Typography {...INLINE_TEXT_PROPS}>{value}</Typography>
        </dd>
    </div>
);
