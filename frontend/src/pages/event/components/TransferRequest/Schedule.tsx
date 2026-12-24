import {
    type FC,
    Fragment,
} from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import { PARAGRAPH_TEXT_PROPS } from '../../../../common/constants/typography';
import styles from '../../index.module.scss';
import { groupTransferSelector } from '../../redux/store/selectors';
import { type IScheduleProps } from '../../types';
import { getTransferTimingLabel } from '../../utils/getTransferTimingLabel';
import { TransferConditions } from './TransferConditions';
import { TransferTimes } from './TransferTimes';

export const Schedule: FC<IScheduleProps> = ({ visible }) => {
    const route = useSelector(groupTransferSelector);

    if (!route) return null;

    const collecting = route.status === 'collecting';
    const { timing } = route;
    const showTimes = visible && route.status !== 'declined';

    return (
        <Fragment>
            {showTimes && <TransferTimes />}

            {visible && <TransferConditions />}

            {collecting && (
                <Typography
                    {...PARAGRAPH_TEXT_PROPS}
                    className={styles.notice}
                >
                    Рейс и стоимость пока не подтверждены. Заявка на обе стороны не обязывает к покупке.
                </Typography>
            )}

            {showTimes && (
                <Typography {...PARAGRAPH_TEXT_PROPS}>
                    {getTransferTimingLabel(timing)}
                </Typography>
            )}

            {visible && (
                <Typography {...PARAGRAPH_TEXT_PROPS}>
                    {`Участники из ${route.stops.length} населённых пунктов · туда и обратно`}
                </Typography>
            )}
        </Fragment>
    );
};
