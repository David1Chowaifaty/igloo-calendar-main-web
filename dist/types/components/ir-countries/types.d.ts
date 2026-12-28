import type { CountryCurrency, LevelTwoNaming } from "../../services/countries/index";
/** Predefined lists the country form picks from. */
export interface CountrySetup {
    currencies: CountryCurrency[];
    levelTwoNamings: LevelTwoNaming[];
}
