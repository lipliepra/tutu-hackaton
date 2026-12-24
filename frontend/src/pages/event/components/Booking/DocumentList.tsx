import {
    type FC,
    Fragment,
    useState,
} from 'react';
import { useSelector } from 'react-redux';

import { type TNullable } from '../../../../common/types/common';
import {
    bookingIdSelector,
    documentsSelector,
    tripSelector,
} from '../../redux/store/selectors';
import { DocumentCard } from './DocumentCard';
import { DocumentPreview } from './DocumentPreview';

export const DocumentList: FC = () => {
    const trip = useSelector(tripSelector);
    const bookingId = useSelector(bookingIdSelector);
    const documents = useSelector(documentsSelector);

    const [active, setActive] = useState<TNullable<number>>(null);

    if (!trip || !bookingId) return null;

    return (
        <Fragment>
            <ul>
                {documents.map((ticket, index) => (
                    <li key={ticket.title}>
                        <DocumentCard
                            onOpen={() => { setActive(index); }}
                            ticket={ticket}
                        />
                    </li>
                ))}
            </ul>

            {active !== null && (
                <DocumentPreview
                    number={`${bookingId}-${active + 1}`}
                    onClose={() => { setActive(null); }}
                    people={trip.people}
                    ticket={documents[active]}
                />
            )}
        </Fragment>
    );
};
