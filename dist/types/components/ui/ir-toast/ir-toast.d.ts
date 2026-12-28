import { TPositions } from './toast';
export declare class IrToast {
    el: HTMLIrToastElement;
    /**
     * Position where toasts will appear.
     * Options include: `'top-left'`, `'top-right'`, `'bottom-left'`, `'bottom-right'`.
     */
    position: TPositions;
    connectedCallback(): void;
    disconnectedCallback(): void;
    private get providerPosition();
    render(): any;
}
