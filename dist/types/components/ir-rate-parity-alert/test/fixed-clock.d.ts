/**
 * Freezes "now" for `new Date()` and `Date.now()` (moment reads both) while leaving timers alone, so spec pages still
 * settle. Jest 27's fake timers can't fake the date without also faking setTimeout. Returns the restore function.
 */
export declare function freezeToday(today: Date): () => void;
