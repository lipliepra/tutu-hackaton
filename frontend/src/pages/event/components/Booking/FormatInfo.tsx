import {
    type FC,
    Fragment,
} from 'react';
import { useSelector } from 'react-redux';

import {
    formatDateTime,
    formatPrice,
} from '../../../../common/utils/formatTravel';
import { tripFieldsSelector } from '../../redux/store/selectors';
import { type IFormatInfoProps } from '../../types';

export const FormatInfo: FC<IFormatInfoProps> = ({
    option,
    selected,
}) => {
    const fields = useSelector(tripFieldsSelector);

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
            <b>{`${formatPrice(option.totalPrice)} за ${fields.people} чел.`}</b>

            <span>
                {`Туда и обратно${option.nights
                    ? ' + отель'
                    : ''}${fields.hasTicket
                    ? ' · билеты уже есть'
                    : ' + вход'}`}
            </span>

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
