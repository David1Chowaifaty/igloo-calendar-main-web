/** Whether the hotel hid the property's rate parity alert until the next run (the cookie expires when that run starts). */
export declare function isRateParityAlertDismissed(propertyId: number): boolean;
/** Hides the property's rate parity alert, on every PMS page, until the next Thursday run. */
export declare function dismissRateParityAlertUntilNextRun(propertyId: number, now?: Date): void;
