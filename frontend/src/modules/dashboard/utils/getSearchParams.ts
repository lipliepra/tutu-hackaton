import { getTripParams } from './getTripParams';
import { DESTINATIONS } from '../constants';
import { type TSearchFields } from '../types';

export const getSearchParams = (fields: TSearchFields) => ({
    ...getTripParams(fields),
    destination: fields.destination === DESTINATIONS[0]
        ? undefined
        : fields.destination,
    query: fields.query.trim() || undefined,
});
