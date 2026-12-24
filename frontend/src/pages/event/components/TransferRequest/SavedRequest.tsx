import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import { PARAGRAPH_TEXT_PROPS } from '../../../../common/constants/typography';
import { formatPassengerCount } from '../../../../common/utils/formatTravel';
import styles from '../../index.module.scss';
import { transferRequestSelector } from '../../redux/store/selectors';

export const SavedRequest: FC = () => {
    const request = useSelector(transferRequestSelector);

    if (!request) return null;

    return (
        <Typography
            {...PARAGRAPH_TEXT_PROPS}
            className={styles.saved}
        >
            {`Заявка отправлена · ${request.city} · ${formatPassengerCount(request.people)}. Ждём решения перевозчика.`}
        </Typography>
    );
};
