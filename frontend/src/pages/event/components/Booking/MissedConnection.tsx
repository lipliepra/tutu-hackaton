import {
    type FC,
    Fragment,
} from 'react';

import { Typography } from '../../../../common/components/Typography';
import { PARAGRAPH_TEXT_PROPS } from '../../../../common/constants/typography';
import {
    formatDateTime,
    formatPrice,
} from '../../../../common/utils/formatTravel';
import styles from '../../index.module.scss';
import { type IMissedConnectionProps } from '../../types';
import { ReturnCalculation } from './ReturnCalculation';

export const MissedConnection: FC<IMissedConnectionProps> = ({
    route,
    trip,
}) => {
    const {
        timing,
        eveningMargin,
        eveningDeparture,
        stay,
    } = route;

    return (
        <Fragment>
            <Typography
                {...PARAGRAPH_TEXT_PROPS}
                className={styles.verdict}
            >
                {`Не хватает ${-eveningMargin} минут. ${route.terminal} · отправление в ${eveningDeparture}.`}
            </Typography>

            {timing && (
                <Fragment>
                    <Typography {...PARAGRAPH_TEXT_PROPS}>
                        {timing.available < 0
                            ? `Рейс уходит за ${-timing.available} мин до окончания события. `
                            : `После окончания в ${timing.endAt.slice(11)} до рейса ${timing.available} мин. `}

                        {`На выход, дорогу и посадку нужно ${timing.required} мин. Самое раннее отправление — ${timing.earliest.slice(11)}.`}
                    </Typography>

                    <ReturnCalculation
                        direct={false}
                        flight={route.mode === 'Самолёт'}
                        timing={timing}
                    />
                </Fragment>
            )}

            {stay && (
                <Typography {...PARAGRAPH_TEXT_PROPS}>
                    {`С ночёвкой в отеле «${stay.name}» — ${formatPrice(trip.totalPrice)} за ${trip.people} чел. `}

                    {trip.people > 1 && `По ${formatPrice(trip.totalPrice / trip.people)} на человека. `}

                    {`Возвращение в ${trip.origin} · ${formatDateTime(route.homeAt)}.`}
                </Typography>
            )}
        </Fragment>
    );
};
