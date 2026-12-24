export const ENDPOINTS = {
    trips: '/trips',
    event: (id: string) => `/events/${encodeURIComponent(id)}`,
};
