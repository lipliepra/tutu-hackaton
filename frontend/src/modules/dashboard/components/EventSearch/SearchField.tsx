import { Typography } from '../../../../common/components/Typography';
import { INLINE_TEXT_PROPS } from '../../../../common/constants/typography';
import { type CFC } from '../../../../common/types/common';
import styles from '../../index.module.scss';
import { type ISearchFieldProps } from '../../types';

export const SearchField: CFC<ISearchFieldProps> = ({
    label,
    children,
}) => (
    <label className={styles.field}>
        <Typography {...INLINE_TEXT_PROPS}>{label}</Typography>

        {children}
    </label>
);
