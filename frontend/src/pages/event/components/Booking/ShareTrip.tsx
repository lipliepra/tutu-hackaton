import {
    type FC,
    useState,
} from 'react';

import Share from '../../../../common/assets/icons/share.svg';
import { Typography } from '../../../../common/components/Typography';
import { INLINE_TEXT_PROPS } from '../../../../common/constants/typography';
import styles from '../../index.module.scss';
import {
    type IShareTripProps,
    type TShareStatus,
} from '../../types';
import { createTripLink } from '../../utils/createTripLink';

export const ShareTrip: FC<IShareTripProps> = (props) => {
    const { invite } = props;

    const [status, setStatus] = useState<TShareStatus>();

    const link = createTripLink(props);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(link);
            setStatus('copied');
        } catch {
            setStatus('manual');
        }
    };

    return (
        <div className={styles.share}>
            <button
                className={styles.edit}
                onClick={() => { void handleCopy(); }}
                type='button'
            >
                {!invite && <Share aria-hidden='true' />}

                <span>
                    {invite
                        ? 'Пригласить друзей'
                        : 'Поделиться поездкой'}
                </span>
            </button>

            {status === 'copied' && (
                <span role='status'>
                    <Typography {...INLINE_TEXT_PROPS}>
                        {invite
                            ? 'Ссылка на трансфер скопирована'
                            : 'Ссылка на поездку скопирована'}
                    </Typography>
                </span>
            )}

            {status === 'manual' && (
                <label>
                    <Typography {...INLINE_TEXT_PROPS}>
                        {invite
                            ? 'Скопируйте ссылку на трансфер'
                            : 'Скопируйте ссылку на поездку'}
                    </Typography>

                    <input
                        onFocus={(event) => { event.target.select(); }}
                        value={link}
                        readOnly
                    />
                </label>
            )}
        </div>
    );
};
