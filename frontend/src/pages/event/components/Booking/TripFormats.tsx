import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { Typography } from '../../../../common/components/Typography';
import { HEADING_3_PROPS } from '../../../../common/constants/typography';
import styles from '../../index.module.scss';
import {
    choicesSelector,
    tripOptionsSelector,
} from '../../redux/store/selectors';
import { TransferOption } from './TransferOption';
import { TripFormat } from './TripFormat';

export const TripFormats: FC = () => {
    const choices = useSelector(choicesSelector);
    const options = useSelector(tripOptionsSelector);

    if (!choices || !options) return null;

    return (
        <section className={styles.formats}>
            <Typography {...HEADING_3_PROPS}>Как вернуться после события?</Typography>

            <div className={styles.choices}>
                {choices.formats.map((option) => (
                    <TripFormat
                        key={option.options?.service ?? option.nights}
                        option={option}
                    />
                ))}

                <TransferOption />
            </div>
        </section>
    );
};
