import { AllowedPaymentMethod } from "../../../../../models/property";
import { EventEmitter } from '../../../../../stencil-public-runtime';
import { ZodIssue } from 'zod';
/**
 * @part base - The outer container.
 * @part message - Centered informational text (no deposit required, pay by card, on credit).
 * @part security-notice - Payment security notice shown for secure card capture with no prepayment.
 * @part payment-select - The payment method `ir-select`.
 * @part card-form - The card details form.
 * @part card-form-fields - Column wrapping the card form fields.
 * @part card-holder-field - Fieldset of the card holder name input.
 * @part card-holder-input - The card holder name `ir-input`.
 * @part card-number-input - The `ir-credit-card-input`.
 * @part card-form-row - Row holding the expiry date field.
 * @part expiry-field - Fieldset of the expiry date input.
 * @part expiry-input - The expiry date `ir-input`.
 * @part method-details - Container for non-card method details (e.g. bank transfer).
 * @part method-name - Method name, shown when it is the only option.
 * @part method-description - Localized method description.
 * @part card-error - Unsupported card type warning.
 * @part method-logo - Logo image of the selected payment method.
 */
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
    private renderMessage;
    private renderPaymentSelect;
    private renderPaymentOptions;
    render(): any;
}
