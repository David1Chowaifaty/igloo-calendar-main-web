import type { SetupService } from "../../services/setup/index";
type CsvExporter = Pick<SetupService, 'exportSetupEntriesToCSV'>;
type Download = (url: string, filename?: string) => void;
/**
 * Exports every setup entry in one language. Setup builds the file server-side and
 * answers with its URL. Language codes go up upper-cased, as Get_Missing_Setup_Entries
 * expects too.
 */
export declare function exportSetupEntriesCsv(service: CsvExporter, languageCode: string, download: Download): Promise<void>;
export {};
