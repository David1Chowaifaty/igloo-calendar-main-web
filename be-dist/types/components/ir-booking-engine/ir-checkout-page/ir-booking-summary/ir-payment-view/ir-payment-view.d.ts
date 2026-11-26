import { AllowedPaymentMethod } from "../../../../../models/property";
import { EventEmitter } from '../../../../../stencil-public-runtime';
import { ZodIssue } from 'zod';
export declare class IrPaymentView {
    prepaymentAmount: number;
    errors: Record<string, ZodIssue>;
    /** Restricts the choice to active payment gateways and reports the selection through `paymentMethodChange` instead of the checkout store. */
    onlinePaymentMethodsOnly: boolean;
    /** Payment method code selected initially when it is part of the available methods. */
    defaultPaymentMethodCode: string;
    selectedPaymentMethod: string;
    cardType: string;
    paymentDetails: {
        paymentMethods: AllowedPaymentMethod[];
        filteredMap: {
            id: string;
            value: string;
        }[];
    };
    imageLoadError: boolean;
    paymentMethodChange: EventEmitter<string>;
    componentWillLoad(): void;
    handlePrePaymentAmount(newValue: number, oldValue: number): void;
    private setPaymentMethod;
    private setPaymentDetails;
    private getExpiryMask;
    private handlePaymentSelectionChange;
    private renderPaymentMethod;
    private renderPaymentSelect;
    private renderPaymentOptions;
    render(): any;
}
