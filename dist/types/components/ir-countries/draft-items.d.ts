interface Identified {
    id?: number;
}
/** Id for an item the backend has not seen yet: negative and unique within its list. */
export declare function nextDraftId(items: Identified[]): number;
/** Replaces the item with the same id, or appends it. */
export declare function upsertById<T extends Identified>(items: T[], item: T): T[];
export declare function removeById<T extends Identified>(items: T[], id: number): T[];
export {};
