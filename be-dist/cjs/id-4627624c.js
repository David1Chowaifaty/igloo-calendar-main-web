'use strict';

/**
 * Generates a random RFC 4122 v4 UUID for use as a unique DOM id / key.
 *
 * `crypto.randomUUID` is only exposed in secure contexts (HTTPS/localhost), and the
 * booking engine can be embedded on plain-HTTP host pages, so fall back to
 * `crypto.getRandomValues`, which is available everywhere.
 */
function generateId() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
        return crypto.randomUUID();
    }
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = (bytes[6] & 0x0f) | 0x40; // version 4
    bytes[8] = (bytes[8] & 0x3f) | 0x80; // variant 10
    const hex = Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

exports.generateId = generateId;

//# sourceMappingURL=id-4627624c.js.map