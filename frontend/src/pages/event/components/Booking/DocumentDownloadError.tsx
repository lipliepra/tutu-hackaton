import { type FC } from 'react';

import { Typography } from '../../../../common/components/Typography';
import { INLINE_TEXT_PROPS } from '../../../../common/constants/typography';

export const DocumentDownloadError: FC = () => (
    <p role='alert'>
        <Typography {...INLINE_TEXT_PROPS}>
            Не удалось скачать документ. Попробуйте ещё раз.
        </Typography>
    </p>
);
