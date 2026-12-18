/**
 * Freezes "now" for `new Date()` and `Date.now()` (moment reads both) while leaving timers alone, so spec pages still
 * settle. Jest 27's fake timers can't fake the date without also faking setTimeout. Returns the restore function.
 */
export function freezeToday(today) {
    const RealDate = Date;
    const now = today.getTime();
    class FrozenDate extends RealDate {
        constructor(...args) {
            if (args.length === 0) {
                super(now);
            }
            else {
                super(...args);
            }
        }
        static now() {
            return now;
        }
    }
    globalThis.Date = FrozenDate;
    return () => {
        globalThis.Date = RealDate;
    };
}
