/** Id for an item the backend has not seen yet: negative and unique within its list. */
export function nextDraftId(items) {
    return Math.min(0, ...items.map(item => item.id)) - 1;
}
/** Replaces the item with the same id, or appends it. */
export function upsertById(items, item) {
    return items.some(existing => existing.id === item.id) ? items.map(existing => (existing.id === item.id ? item : existing)) : [...items, item];
}
export function removeById(items, id) {
    return items.filter(item => item.id !== id);
}
