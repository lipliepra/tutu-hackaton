import styles from './index.module.scss';

export const PageLoader = () => (
    <div
        className={styles.loader}
        role='status'
    >
        Загрузка
    </div>
);
