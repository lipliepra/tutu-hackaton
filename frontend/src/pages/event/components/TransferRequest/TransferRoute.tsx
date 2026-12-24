import {
    type FC,
    useState,
} from 'react';

import styles from '../../index.module.scss';
import { type ITransferRouteProps } from '../../types';
import { TransferStops } from './TransferStops';

export const TransferRoute: FC<ITransferRouteProps> = ({ expanded }) => {
    const [back, setBack] = useState(false);

    return (
        <div className={styles.transferRoute}>
            {expanded && (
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
            )}

            <TransferStops
                expanded={expanded}
                returning={expanded && back}
            />
        </div>
    );
};
