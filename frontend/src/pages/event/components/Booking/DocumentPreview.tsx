import {
    type FC,
    type MouseEventHandler,
    useLayoutEffect,
    useRef,
    useState,
} from 'react';

import Cross from '../../../../common/assets/icons/cross.svg';
import { useDisableScroll } from '../../../../common/hooks/useDisableScroll';
import styles from '../../index.module.scss';
import { type IDocumentPreviewProps } from '../../types';
import { downloadPng } from '../../utils/downloadPng';
import { DocumentDownloadError } from './DocumentDownloadError';
import { TripDocument } from './TripDocument';

export const DocumentPreview: FC<IDocumentPreviewProps> = ({
    ticket,
    number,
    people,
    onClose,
}) => {
    const dialog = useRef<HTMLDialogElement>(null);
    const image = useRef<SVGSVGElement>(null);

    const [error, setError] = useState(false);

    useDisableScroll(true);

    useLayoutEffect(() => {
        const node = dialog.current;

        node?.showModal();

        return () => { node?.close(); };
    }, []);

    const handleBackdropClick: MouseEventHandler<HTMLDialogElement> = (event) => {
        if (event.target === event.currentTarget) onClose();
    };

    const handleDownload = async () => {
        if (!image.current) return;

        try {
            setError(false);
            await downloadPng(image.current, `${ticket.title} — ${number}`);
        } catch {
            setError(true);
        }
    };

    return (
        <dialog
            aria-label={ticket.title}
            className={styles.dialog}
            onCancel={onClose}
            onClick={handleBackdropClick}
            ref={dialog}
        >
            <div className={styles.preview}>
                <button
                    aria-label='Закрыть'
                    className={styles.close}
                    onClick={onClose}
                    type='button'
                >
                    <Cross aria-hidden='true' />
                </button>

                <TripDocument
                    number={number}
                    people={people}
                    ref={image}
                    ticket={ticket}
                />

                <button
                    className={styles.download}
                    onClick={() => { void handleDownload(); }}
                    type='button'
                >
                    Скачать PNG
                </button>

                {error && <DocumentDownloadError />}
            </div>
        </dialog>
    );
};
