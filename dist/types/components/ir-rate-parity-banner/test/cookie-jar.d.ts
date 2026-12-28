/**
 * A browser-like cookie jar on `document.cookie`, with its own clock. mock-doc keeps the cookie as a plain string, so
 * it can neither hold several cookies nor expire one.
 *
 * The jar lives on the document prototype: each `newSpecPage` builds a new document, and the jar must outlive a page
 * the way a browser's cookies outlive a reload. Documents created before the install keep their own `cookie` field.
 */
export declare function installCookieJar(now: Date): {
    setNow: (date: Date) => number;
    restore: () => void;
};
