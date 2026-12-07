import { EventEmitter } from '../../../stencil-public-runtime';
import type { ServiceCategoryOption } from './ir-city-ledger-transaction-drawer/ir-city-ledger-transaction-form/ir-city-ledger-transaction-form.schema';
import { type FolioSummary } from './types';
import type { ICurrency } from "../../../models/property";
import { Agent } from "../../../services/agents/type";
export declare class IrCityLedgerFolio {
    agent: Agent | null;
    propertyId: number;
    ticket: string;
    language: string;
    serviceCategoryOptions: ServiceCategoryOption[];
    currencies: ICurrency[];
    private isTransactionOpen;
    private editingTransaction;
    private deleteTarget;
    private isDeleting;
    private filters;
    private data;
    private isLoading;
    private hasFetched;
    private startingBalance;
    private closingBalance;
    private totalCount;
    private pageIndex;
    private pageSize;
    private isFetchingExcel;
    folioSummaryUpdate: EventEmitter<FolioSummary>;
    /** An entry was saved or deleted here, so account-level totals shown outside the folio are stale. */
    folioEntriesChanged: EventEmitter<void>;
    private cityLedgerService;
    private unsubscribeRealtime;
    private clLockingPending;
    private clLockingTimer;
    /** Socket messages for this property. */
    private realtime$;
    /** Reload requests. A newer one cancels an older one still in flight, so a stale answer never lands. */
    private folioRequests$;
    private subscriptions;
    connectedCallback(): void;
    disconnectedCallback(): void;
    private getFolioSocketHandlers;
    private handleFolioMessage;
    private applyClLockingUpdates;
    private handleDelete;
    handleAgentChange(newAgent: Agent | null, oldAgent: Agent | null): void;
    private clearData;
    private fetchCl;
    private fetchFolioData;
    private loadFolio;
    private applyFolio;
    render(): any;
}
