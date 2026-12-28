/**
 * Keeps `--viewport-top` on the element set to where it starts on the page, in pixels, so its
 * stylesheet can size it to the space left below. Returns a function that stops it.
 */
export declare function trackViewportTop(element: HTMLElement): () => void;
