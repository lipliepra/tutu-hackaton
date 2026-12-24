import {
    type FC,
    Fragment,
} from 'react';

import {
    formatDateTime,
    formatPrice,
} from '../../../../common/utils/formatTravel';
import { type IFormatInfoProps } from '../../types';

export const FormatInfo: FC<IFormatInfoProps> = ({
    option,
    selected,
}) => {
    if (option.issue) {
        return (
            <Fragment>
                <b>Недоступно</b>

                <span>{option.issue.message}</span>
            </Fragment>
        );
    }

    return (
        <Fragment>
            <b>{`${formatPrice(option.totalPrice)} за поездку`}</b>

            <span>{`В городе · ${formatDateTime(option.homeAt)}`}</span>

            {option.options?.service && (
                <span>
                    {selected
                        ? 'Рейс выбран'
                        : 'Выбрать рейс'}
                </span>
            )}
        </Fragment>
    );
};
