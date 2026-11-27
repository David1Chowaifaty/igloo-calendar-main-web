/**
 * Generates a random RFC 4122 v4 UUID for use as a unique DOM id / key.
 *
 * `crypto.randomUUID` is only exposed in secure contexts (HTTPS/localhost), and the
 * booking engine can be embedded on plain-HTTP host pages, so fall back to
 * `crypto.getRandomValues`, which is available everywhere.
 */
export declare function generateId(): string;
