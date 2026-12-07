import type { SetupService } from "../../services/setup/index";
type CsvImporter = Pick<SetupService, 'importSetupEntriesFromCSV'>;
/** A picked `File` in the browser — only what's read from it, so specs can pass Node's `Blob`. */
type CsvFile = Pick<Blob, 'size' | 'arrayBuffer'>;
/**
 * Imports one language's setup entries from a CSV the user picked. Language codes go up
 * upper-cased, as Export_Setup_Entries_To_CSV expects too.
 */
export declare function importSetupEntriesCsv(service: CsvImporter, languageCode: string, file: CsvFile): Promise<string>;
export {};
