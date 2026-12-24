export const ENDPOINTS = {
    event: (id: string) => `/events/${encodeURIComponent(id)}`,
    transfer: (id: string) => `/events/${encodeURIComponent(id)}/transfer-request`,
    trips: '/trips',
};
