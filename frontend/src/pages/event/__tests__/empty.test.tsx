import { screen } from '@testing-library/react';

import { renderWithStore } from '../../../common/tests/store';
import { BookingHeading } from '../components/Booking/BookingHeading';
import { DocumentList } from '../components/Booking/DocumentList';
import { PriceBreakdown } from '../components/Booking/PriceBreakdown';
import { TransferOption } from '../components/Booking/TransferOption';
import { TransferSummary } from '../components/Booking/TransferSummary';
import { TripDetails } from '../components/Booking/TripDetails';
import { TripRoute } from '../components/Booking/TripRoute';
import { TripSummary } from '../components/Booking/TripSummary';
import { TripSummaryContent } from '../components/Booking/TripSummaryContent';
import { ConfirmedTrip } from '../components/ConfirmedTrip';
import { EventBackLink } from '../components/EventBackLink';
import { EventIntro } from '../components/EventIntro';
import { PlanForm } from '../components/PlanForm';
import { TransferRequest } from '../components/TransferRequest';
import { RequestDetails } from '../components/TransferRequest/RequestDetails';
import { SavedRequest } from '../components/TransferRequest/SavedRequest';
import { Schedule } from '../components/TransferRequest/Schedule';
import { SubmittedRequest } from '../components/TransferRequest/SubmittedRequest';
import { TransferActions } from '../components/TransferRequest/TransferActions';
import { TransferConditions } from '../components/TransferRequest/TransferConditions';
import { TransferForm } from '../components/TransferRequest/TransferForm';
import { TransferHeader } from '../components/TransferRequest/TransferHeader';
import { TransferPickup } from '../components/TransferRequest/TransferPickup';
import { TransferStops } from '../components/TransferRequest/TransferStops';
import { TransferTimes } from '../components/TransferRequest/TransferTimes';

const blocks = {
    EventBackLink: <EventBackLink />,
    EventIntro: <EventIntro />,
    PlanForm: <PlanForm onCalculate={vi.fn()} />,
    TransferRequest: <TransferRequest />,
    BookingHeading: <BookingHeading />,
    DocumentList: <DocumentList />,
    PriceBreakdown: <PriceBreakdown />,
    TripDetails: <TripDetails />,
    TripRoute: <TripRoute />,
    TripSummary: <TripSummary />,
    TripSummaryContent: <TripSummaryContent />,
    TransferOption: <TransferOption />,
    TransferSummary: <TransferSummary />,
    RequestDetails: <RequestDetails />,
    Schedule: <Schedule />,
    SubmittedRequest: <SubmittedRequest />,
    TransferActions: <TransferActions />,
    TransferConditions: <TransferConditions />,
    TransferForm: <TransferForm />,
    TransferHeader: <TransferHeader
        expanded={false}
        onToggle={vi.fn()}
    />,
    TransferPickup: <TransferPickup expanded={false} />,
    TransferStops: <TransferStops returning={false} />,
    TransferTimes: <TransferTimes />,
    SavedRequest: <SavedRequest />,
};

test.each(Object.entries(blocks))('До загрузки события %s не показывает данные поездки', (_, element) => {
    const { container } = renderWithStore(element);
    expect(container).toBeEmptyDOMElement();
});

test('Для отсутствующего бронирования показывает страницу ошибки', () => {
    renderWithStore(<ConfirmedTrip />);
    expect(screen.getByRole('heading', { name: /Страница не найдена/ })).toBeVisible();
});
