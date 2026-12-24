import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import {
    INLINE_TEXT_PROPS,
    STRONG_TEXT_PROPS,
} from '../../../../common/constants/typography';
import {
    formatDateTime,
    formatNightCount,
} from '../../../../common/utils/formatTravel';
import { choicesSelector } from '../../redux/store/selectors';
import { type ILodgingProps } from '../../types';
import { HotelSelect } from './HotelSelect';

export const Lodging: FC<ILodgingProps> = ({ route }) => {
    const choices = useSelector(choicesSelector);

    const {
        stay,
        options,
        transfer,
        boarding,
    } = route;

    if (!stay) return null;

    return (
        <li>
            <Typography {...STRONG_TEXT_PROPS}>
                {`Отель «${stay.name}» · ${formatNightCount(options.nights)}`}
            </Typography>

            <Typography {...INLINE_TEXT_PROPS}>
                {`После выхода · ${stay.walk} мин пешком до отеля`}
            </Typography>

            <Typography {...INLINE_TEXT_PROPS}>
                {`Заселение ${formatDateTime(stay.checkIn)} · выезд ${formatDateTime(stay.checkOut)}`}
            </Typography>

            <Typography {...INLINE_TEXT_PROPS}>
                Стандартный номер, позднее заселение включено. Тариф за человека.
            </Typography>

            {choices && (
                <HotelSelect
                    hotels={choices.hotels}
                    options={options}
                />
            )}

            <Typography {...INLINE_TEXT_PROPS}>
                {`От отеля до места отправления · ${transfer} мин, на посадку · ${boarding} мин`}
            </Typography>
        </li>
    );
};
