import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../common/components/Typography';
import { PARAGRAPH_TEXT_PROPS } from '../../../common/constants/typography';
import {
    TextPatterns,
    TextTags,
} from '../../../common/enums/common';
import { TransferRequestList } from './TransferRequestList';
import { hasTransferRequestsSelector } from '../redux/store/selectors';

export const TransferRequests: FC = () => {
    const hasTransferRequests = useSelector(hasTransferRequestsSelector);

    if (!hasTransferRequests) return null;

    return (
        <section aria-labelledby='transfer-requests'>
            <Typography
                id='transfer-requests'
                pattern={TextPatterns.Inherit}
                tagName={TextTags.Heading2}
            >
                Заявки на трансфер
            </Typography>

            <Typography {...PARAGRAPH_TEXT_PROPS}>
                Заявка не бронирует место. Подтверждённый трансфер нужно оформить отдельно.
            </Typography>

            <TransferRequestList />
        </section>
    );
};
