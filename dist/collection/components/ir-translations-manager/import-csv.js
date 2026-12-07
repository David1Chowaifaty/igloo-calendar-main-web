/**
 * Raw bytes → base64, so the file reaches Setup exactly as written (UTF-8, BOM and all).
 * Chunked because spreading a whole file into `String.fromCharCode` overflows the call stack.
 */
async function toBase64(file) {
    const bytes = new Uint8Array(await file.arrayBuffer());
    let binary = '';
    for (let i = 0; i < bytes.length; i += 0x8000) {
        binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    }
    return btoa(binary);
}
/**
 * Imports one language's setup entries from a CSV the user picked. Language codes go up
 * upper-cased, as Export_Setup_Entries_To_CSV expects too.
 */
export async function importSetupEntriesCsv(service, languageCode, file) {
    const language = languageCode.toUpperCase();
    if (file.size === 0) {
        throw new Error('The selected CSV file is empty');
    }
    return service.importSetupEntriesFromCSV({ language, csv_base64: await toBase64(file) });
}
