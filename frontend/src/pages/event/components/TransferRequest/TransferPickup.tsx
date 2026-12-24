import {
    type FC,
    Fragment,
} from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import { PARAGRAPH_TEXT_PROPS } from '../../../../common/constants/typography';
import { eventSelector } from '../../redux/store/selectors';
import { type ITransferPickupProps } from '../../types';
import { SavedRequest } from './SavedRequest';

export const TransferPickup: FC<ITransferPickupProps> = ({ expanded }) => {
    const event = useSelector(eventSelector);

    if (!event) return null;

    return (
        <Fragment>
            <Typography {...PARAGRAPH_TEXT_PROPS}>Рейс не подтверждён · Заявка без оплаты</Typography>

            <Typography {...PARAGRAPH_TEXT_PROPS}>
                {event.sport
                    ? 'Автобус заберёт вас прямо от арены. Ехать на автовокзал не потребуется.'
                    : 'Автобус заберёт вас прямо от площадки. Ехать на автовокзал не потребуется.'}
            </Typography>

            {!expanded && <SavedRequest />}
        </Fragment>
    );
};
