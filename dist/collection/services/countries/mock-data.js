/**
 * Placeholder data until the backend exposes the countries setup endpoints.
 * Only `CountriesService` may import this file, so replacing it never touches a component.
 */
export const MOCK_LEVEL_TWO_NAMINGS = [
    { code: '001', description: 'Governorate' },
    { code: '002', description: 'State' },
    { code: '003', description: 'Province' },
    { code: '004', description: 'Region' },
    { code: '005', description: 'District' },
];
export const MOCK_CURRENCIES = [
    { id: 1, code: 'USD' },
    { id: 2, code: 'EUR' },
    { id: 3, code: 'INR' },
    { id: 4, code: 'AED' },
];
export const MOCK_MARKETPLACES = [
    { id: 1, name: 'Middle East' },
    { id: 2, name: 'Europe' },
];
export const MOCK_COUNTRIES = [
    {
        id: 1,
        ref: 'Liban',
        english_name: 'Lebanon',
        abbreviation: 'LB',
        gmt_offset: 2,
        currency: { id: 1, code: 'USD' },
        phone_prefix: '+961',
        level_two_naming: { code: '001', description: 'Governorate' },
        cities: [
            {
                id: 1,
                name: 'Beirut',
                gmt_offset: null,
                latitude: 33.8938,
                longitude: 35.5018,
                permalink: 'beirut',
                pois: [
                    { id: 1, name: 'Beirut Airport', latitude: 33.8209, longitude: 35.4884, is_pickup_location: true, is_area: false },
                    { id: 2, name: 'Hamra', latitude: 33.8959, longitude: 35.4784, is_pickup_location: false, is_area: true },
                ],
            },
            { id: 2, name: 'Byblos', gmt_offset: null, latitude: 34.1211, longitude: 35.6481, permalink: 'byblos', pois: [] },
        ],
        marketplaces: [{ id: 1, name: 'Middle East' }],
    },
    {
        id: 2,
        ref: 'France',
        english_name: 'France',
        abbreviation: 'FR',
        gmt_offset: 1,
        currency: { id: 2, code: 'EUR' },
        phone_prefix: '+33',
        level_two_naming: { code: '004', description: 'Region' },
        cities: [{ id: 3, name: 'Paris', gmt_offset: null, latitude: 48.8566, longitude: 2.3522, permalink: 'paris', pois: [] }],
        marketplaces: [{ id: 2, name: 'Europe' }],
    },
    {
        id: 3,
        ref: 'Bharat',
        english_name: 'India',
        abbreviation: 'IN',
        gmt_offset: 5.5,
        currency: { id: 3, code: 'INR' },
        phone_prefix: '+91',
        level_two_naming: { code: '002', description: 'State' },
        cities: [],
        marketplaces: [],
    },
];
