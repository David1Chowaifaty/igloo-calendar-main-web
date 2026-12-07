/**
 * Exports every setup entry in one language. Setup builds the file server-side and
 * answers with its URL. Language codes go up upper-cased, as Get_Missing_Setup_Entries
 * expects too.
 */
export async function exportSetupEntriesCsv(service, languageCode, download) {
    const language = languageCode.toUpperCase();
    const url = await service.exportSetupEntriesToCSV({ language });
    if (!url) {
        throw new Error(`Setup returned no CSV file for ${language}`);
    }
    download(url, `setup-entries-${language}.csv`);
}
