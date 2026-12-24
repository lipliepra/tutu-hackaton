import {
    type FC,
    Fragment,
} from 'react';

import { Typography } from '../../../../common/components/Typography';
import { PARAGRAPH_TEXT_PROPS } from '../../../../common/constants/typography';
import styles from '../../index.module.scss';
import { type IMissedConnectionProps } from '../../types';
import { ReturnCalculation } from './ReturnCalculation';

export const MissedConnection: FC<IMissedConnectionProps> = ({ route }) => {
    const {
        timing,
        eveningMargin,
        eveningDeparture,
    } = route;

    return (
        <Fragment>
            <Typography
                {...PARAGRAPH_TEXT_PROPS}
                className={styles.verdict}
            >
                {`На ${route.mode.toLowerCase()} в ${eveningDeparture.slice(-5)} не хватает ${-eveningMargin} минут`}
            </Typography>

            {timing && (
                <ReturnCalculation
                    direct={false}
                    flight={route.mode === 'Самолёт'}
                    timing={timing}
                />
            )}
        </Fragment>
    );
};
