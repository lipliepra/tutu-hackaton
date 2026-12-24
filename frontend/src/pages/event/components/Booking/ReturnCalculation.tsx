import { type FC } from 'react';

import { Typography } from '../../../../common/components/Typography';
import {
    INLINE_TEXT_PROPS,
    PARAGRAPH_TEXT_PROPS,
} from '../../../../common/constants/typography';
import { formatDateTime } from '../../../../common/utils/formatTravel';
import styles from '../../index.module.scss';
import { type IReturnCalculationProps } from '../../types';
import { getDestinationLabel } from '../../utils/getDestinationLabel';
import { DetailRow } from './DetailRow';

export const ReturnCalculation: FC<IReturnCalculationProps> = ({
    timing,
    direct,
    flight,
}) => {
    const {
        margin,
        exit,
        transfer,
        boarding,
        required,
        earliest,
        departure,
        endAt,
        available,
        delay,
    } = timing;

    return (
        <details className={styles.calculation}>
            <summary>
                <Typography {...INLINE_TEXT_PROPS}>
                    {margin < 0
                        ? 'Почему я не успеваю?'
                        : 'Как рассчитан запас?'}
                </Typography>
            </summary>

            <dl>
                <DetailRow
                    value={formatDateTime(endAt)}
                    label={delay
                        ? `Окончание с задержкой ${delay} мин`
                        : 'Окончание события'}
                />

                <DetailRow
                    label='Выход с площадки'
                    value={`${exit} мин`}
                />

                <DetailRow
                    label={getDestinationLabel(direct, flight)}
                    value={`${transfer} мин`}
                />

                <DetailRow
                    label='Посадка'
                    value={`${boarding} мин`}
                />

                <DetailRow
                    label='Самое раннее отправление'
                    value={formatDateTime(earliest)}
                />

                <DetailRow
                    label='Рейс по расписанию'
                    value={formatDateTime(departure)}
                />
            </dl>

            <Typography {...PARAGRAPH_TEXT_PROPS}>
                {available < 0
                    ? `Рейс уходит за ${-available} мин до окончания события.`
                    : `До рейса ${available} мин. На выход, дорогу и посадку нужно ${required} мин.`}
            </Typography>
        </details>
    );
};
