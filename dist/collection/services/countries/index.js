import axios from "axios";
import { InterceptorError } from "../../components/ir-interceptor/InterceptorError";
import { CountrySchema } from "./types";
export * from './types';
/** Every endpoint answers 200 and reports its failures in `ExceptionMsg`. */
async function post(endpoint, params = {}) {
    const { data } = await axios.post(endpoint, params);
    if (data.ExceptionMsg) {
        throw new InterceptorError(data.ExceptionMsg, data.ExceptionCode);
    }
    return data.My_Result;
}
const toCountry = ({ country_ref, ...country }) => ({ ...country, ref: country_ref ?? country.ref });
/** Whether the country and everything in it have been saved, and so have their real ids. */
function hasRealIds({ id, cities, marketplaces }) {
    return [{ id }, ...cities, ...cities.flatMap(city => city.pois), ...marketplaces].every(item => item.id > 0);
}
const isCountry = (answer) => !!(answer?.country_ref ?? answer?.ref) && !!answer.cities && !!answer.marketplaces;
/** The country with the names its marketplaces have in `renamed`. Each country keeps its own copy of the name. */
export function withMarketplaceNames(country, renamed) {
    return { ...country, marketplaces: country.marketplaces.map(linked => renamed.find(({ id }) => id === linked.id) ?? linked) };
}
/** Countries setup. Every endpoint but the currencies one is for Super Admins only. */
export class CountriesService {
    async getCountries() {
        const countries = await post('/Get_Exposed_Countries_Mgmt');
        return countries.map(toCountry);
    }
    /** Whole hours only, in order. */
    async getGmtOffsets() {
        const offsets = await post('/Get_Exposed_Gmt_Offsets');
        return offsets.map(({ code }) => Number(code));
    }
    getLevelTwoNamings() {
        return post('/Get_Exposed_Level_Two_Namings');
    }
    getCurrencies() {
        return post('/Get_Exposed_Currencies');
    }
    /** Every marketplace, whether or not a country is linked to it. */
    getMarketplaces() {
        return post('/Get_Exposed_Marketplaces');
    }
    /**
     * Creates the country when its id is negative, otherwise updates it. Its cities and marketplaces are saved with it,
     * and a renamed marketplace is renamed everywhere.
     *
     * Resolves to the country as saved, or to null when it had new items and the backend did not return their ids.
     * Read the countries again then: saving those items a second time would create them twice.
     */
    async saveCountry(country) {
        const sent = CountrySchema.parse(country);
        const answer = await post('/Save_Exposed_Country', { country: sent });
        const saved = isCountry(answer) ? toCountry(answer) : sent;
        if (hasRealIds(saved))
            return saved;
        return hasRealIds(sent) ? sent : null;
    }
}
