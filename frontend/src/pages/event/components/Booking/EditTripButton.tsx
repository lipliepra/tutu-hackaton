import { type FC } from 'react';

import Pencil from '../../../../common/assets/icons/pencil.svg';
import { useActions } from '../../../../common/hooks/useActions';
import styles from '../../index.module.scss';
import { plannerActions } from '../../redux/actions';

export const EditTripButton: FC = () => {
    const { editTrip } = useActions(plannerActions);

    return (
        <button
            className={styles.edit}
            id='edit-trip'
            onClick={editTrip}
            type='button'
        >
            <Pencil aria-hidden='true' />

            <span>Изменить параметры</span>
        </button>
    );
};
