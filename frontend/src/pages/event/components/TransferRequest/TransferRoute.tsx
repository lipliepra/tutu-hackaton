import {
    type FC,
    useState,
} from 'react';

import styles from '../../index.module.scss';
import { TransferStops } from './TransferStops';

export const TransferRoute: FC = () => {
    const [back, setBack] = useState(false);

    return (
        <div className={styles.transferRoute}>
            <div className={styles.directions}>
                <button
                    aria-pressed={!back}
                    onClick={() => { setBack(false); }}
                    type='button'
                >
                    Туда
                </button>

                <button
                    aria-pressed={back}
                    onClick={() => { setBack(true); }}
                    type='button'
                >
                    Обратно
                </button>
            </div>

            <TransferStops returning={back} />
        </div>
    );
};
