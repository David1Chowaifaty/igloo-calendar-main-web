import { h } from "@stencil/core";
import moment from "moment";
import { LocaleController } from "../../../services/locale/locale.controller";
import { SCREEN_TABLES } from "../../../services/locale/screen-tables";
import { LanguageSync } from "../../../services/locale/language-sync";
import { t } from "../../../services/locale/t";
export class IrPmsPage {
    propertyid;
    ticket;
    language = 'en';
    /** The shell has no server-localized data of its own; strings re-render through the store. */
    languageSync = new LanguageSync(SCREEN_TABLES.pmsPage, () => LocaleController.load({ tables: SCREEN_TABLES.pmsPage }));
    componentWillLoad() {
        LocaleController.load({ language: this.language, tables: SCREEN_TABLES.pmsPage });
    }
    componentDidLoad() {
        this.languageSync.connect();
    }
    disconnectedCallback() {
        this.languageSync.disconnect();
    }
    languageChanged(next, previous) {
        this.languageSync.propChanged(next, previous);
    }
    input;
    menuDrawerRef;
    notifications = [
        {
            id: '1',
            type: 'info',
            title: t('Lcz_Welcome', { fallback: 'Welcome!' }),
            message: t('Lcz_AccountCreatedSuccessfully', { fallback: 'Your account has been created successfully.' }),
            date: moment().format('YYYY-MM-DD'),
            hour: 10,
            minute: 10,
            read: false,
            dismissible: true,
        },
        {
            id: '2',
            type: 'warning',
            title: t('Lcz_StorageAlmostFull', { fallback: 'Storage Almost Full' }),
            message: t('Lcz_StorageUsageWarning', { fallback: 'You have used 90% of your storage. Please upgrade.' }),
            date: moment().add(-1, 'days').format('YYYY-MM-DD'),
            hour: 1,
            minute: 10,
            read: false,
            dismissible: true,
            link: { href: '#', text: t('Lcz_UpgradeNow', { fallback: 'Upgrade now' }) },
        },
        {
            id: '3',
            type: 'success',
            title: t('Lcz_PaymentReceived', { fallback: 'Payment Received' }),
            message: t('Lcz_InvoicePaidThankYou', { fallback: 'Your invoice has been paid. Thank you!' }),
            date: moment().add(-2, 'month').format('YYYY-MM-DD'),
            hour: 10,
            minute: 10,
            read: true,
            dismissible: true,
        },
    ];
    render() {
        return (h("div", { key: '68f3d74623cc5a9743196654823995591d2eef99' }, h("ir-interceptor", { key: '3f75dafc1a043bd09947cc1d6e1c6fb9afba52cf' }), h("ir-toast", { key: '358decbeabc116438ea443f6d6bc3aafb76f2a10' }), h("header", { key: '8da35b4e2a0465d807ca7cdf1d8d784b7c93ecfa', class: "app-header", dir: "rtl" }, h("div", { key: '6c401946f93819f7ad3c0ffd919c745e063f6891', class: "app-header__left" }, h("ir-custom-button", { key: '51beaab5a7d904c954e7a820895e66874ac1337e', onClickHandler: () => this.menuDrawerRef.openDrawer(), size: "s", appearance: "plain", variant: "neutral", class: "header-action" }, h("wa-icon", { key: '9df10026c5703013c9090aacdc096b005fc0e4ae', name: "bars", style: { fontSize: '1.2rem' } })), h("ir-property-switcher", { key: '2114d909eeafb69277973bd54ece2f9a62f2f669', ticket: this.ticket })), h("div", { key: 'a023e0b6ec40639ff7cdff4cd38c83b0089f95d5', class: "app-header__center" }, h("ir-pms-search", { key: '2d3e67b4ed27c180ebf56c868349377a30646f6b', "onCombobox-select": e => {
                console.log(e.detail);
            }, ticket: this.ticket, propertyid: this.propertyid, language: this.language, class: "header-search" })), h("div", { key: 'e5c8c54cdeada2a0b5ec5544e626aab1f27fbd94', class: "app-header__right" }, h("ir-booking-new-form", { key: '21f6c021254fc7ffaf9ef9f74cb8b2789aa996f4', dir: "rtl", language: "ar", ticket: this.ticket, "prop:propertyid": this.propertyid }, h("ir-custom-button", { key: '2ce9cd36c0c77fff0a6b4c717b04f5ccf2711480', slot: "trigger", id: "add-booking-btn", size: "s", appearance: "plain", variant: "brand" }, h("wa-icon", { key: '1a564aed72a267827cadd175a7bc20b4a5577604', name: "circle-plus", style: { fontSize: '1.2rem' } }))), h("wa-tooltip", { key: '59fae4ec5f20157acf378b195214d23375655899', for: "add-booking-btn" }, t('Lcz_NewBooking', { fallback: 'New booking' })), h("ir-custom-button", { key: '0030d064a2f998dc67887263731dedc30ed3fb62', id: "calendar-btn", href: "/frontdesk.aspx", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: '00fe515de9fb0bb4c2b4be558008a7d7c58ce730', name: "calendar", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: '2a4d5db813c65d9402587843522f99765940b8ae', for: "calendar-btn" }, t('Lcz_Calendar', { fallback: 'Calendar' })), h("ir-custom-button", { key: 'fb7ab8a3a336312bb05607ac868d8893bf5b1bff', href: "/acbookinglist.aspx", id: "rooms-btn", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: '1dff723ad8394783af513a67b1211079e6b5da3c', name: "bed", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: '0570401bcd92f61f794915cc08b9d3ff8075a0c5', for: "rooms-btn" }, t('Lcz_Bookings', { fallback: 'Bookings' })), h("ir-custom-button", { key: '7ad3729501df69684a234eef0c97f50a0d59f4c5', id: "departures-btn", href: "AcDepartures.aspx", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: 'f9e3b16773e7bc57ba9873903a55f0f658e24a3d', name: "plane-departure", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: '7b7ef5f38c64f2acf929c5592334d195008d1707', for: "departures-btn" }, t('Lcz_CheckOuts', { fallback: 'Check-outs' })), h("ir-custom-button", { key: 'b1947e7d33d638d99aee7803fb7190adc282fce0', href: "/AcArrivals.aspx", id: "arrivals-btn", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: '154c8ee71371ad5f3b554b690012f6f6b76321a0', name: "plane-arrival", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: '466ab8931f12f92bff4807b05583aab4ce1de98a', for: "arrivals-btn" }, t('Lcz_CheckIns', { fallback: 'Check-ins' })), h("ir-notifications", { key: 'a7442a6f5d6647e0a9045a18242b88e1c908af17', propertyid: this.propertyid, ticket: this.ticket }), h("wa-dropdown", { key: '608619cc91339e79a3a484a5c35551c1352e2132' }, h("wa-avatar", { key: 'a9a8bcc189fe67b14d71beffa1a50051314611d2', slot: "trigger", style: { '--size': '2rem', 'marginInlineStart': '0.5rem' } }), h("wa-dropdown-item", { key: '1da02f53e8e7e3eb9eb6ea07934e7939bcc5ed37' }, h("wa-icon", { key: '3507ab57f679e7019103a6b7a15ca5d3bef073aa', slot: "icon", name: "globe" }), t('Lcz_ViewYourWebsite', { fallback: 'View Your Website' })), h("wa-dropdown-item", { key: '0d5df02cc9dfcff28384a973229fc04f1f46f678' }, h("wa-icon", { key: '97d7c014d70dd16bd1412f7dd052335077a44d71', slot: "icon", name: "arrow-up-right-from-square" }), "bookingmystay.com/A35"), h("wa-dropdown-item", { key: 'c98232ff6de7e83556382f9bcaac218313f30019', disabled: true }, h("wa-icon", { key: 'cfdc03a391332b86f59c9c289045b916f604ae8b', slot: "icon", name: "hashtag" }), "Property ID: 42"), h("wa-divider", { key: '8d35f550df33283e12959b5fa0e16ede204dcf45' }), h("wa-dropdown-item", { key: '903965f67aa79979c6c00c26af480efd80498f8c' }, h("wa-icon", { key: '6b25b374de6f30b61135670fc4c91a737bfcbe5a', slot: "icon", name: "users" }), t('Lcz_ExtranetUsers', { fallback: 'Extranet Users' })), h("wa-dropdown-item", { key: '1a62427af45918d56142b620201acb2cc9b6ccf0' }, h("wa-icon", { key: '02a32b8a050d41a84d63278e3bf961f376f2ea97', slot: "icon", name: "lock" }), t('Lcz_ChangePassword', { fallback: 'Change Password' })), h("wa-divider", { key: '33c44561e91ec4aec6f01a6de201e1bb1a29a28d' }), h("wa-dropdown-item", { key: '2052493821cbdc84247f9488bdee6554e7376017' }, h("wa-icon", { key: '54f75568c1e0378c31ff4edd5ca0d25404cc8506', slot: "icon", name: "wallet" }), t('Lcz_Billing', { fallback: 'Billing' })), h("wa-divider", { key: '8077bf45fe328ba5e7b0836afcef4abc9c990d8b' }), h("wa-dropdown-item", { key: '8eaffc5a606acf7037d334c71114252b7770034f', variant: "danger" }, h("wa-icon", { key: '7a14490d2095cea93114aded1644ad0378ff355d', slot: "icon", name: "power-off" }), t('Lcz_Logout', { fallback: 'Logout' }))))), h("ir-menu-drawer", { key: '63d2752f27772771445f921dab426eb71778593c', dir: "rtl", ref: el => (this.menuDrawerRef = el) }, h("div", { key: '4eef7ad24ed429a5bf8bfc6a14980b2e7f9fd766', slot: "label" }, h("img", { key: '7312118783f98d3d1b14cc4c65232281148833d2', style: { height: '24px' }, src: "\thttps://x.igloorooms.com/app-assets/images/logo/logo-dark.png", alt: "" })), h("ir-menu", { key: 'f5c0346145b476714cdc8f259fb585057eca1fad', dir: "rtl" }, h("ir-property-switcher", { key: 'e4713aaaefe7a529ff1faa53cd1c512d4a78d4a8', ticket: this.ticket }), h("ir-menu-item", { key: '14b19435f57a60f19870a080050b685c4f9a6fa9', slot: "summary" }, t('Lcz_Property', { fallback: 'Property' })), h("ir-menu-item", { key: '685ec077d04a31f42d579733580f5da93b0e9d08', href: "acdashboard.aspx" }, t('Lcz_Dashboard', { fallback: 'Dashboard' })), h("ir-menu-item", { key: '00bd82acf14179e0361c8d72db131fab5fda19e7', href: "frontdesk.aspx" }, t('Lcz_Frontdesk', { fallback: 'Frontdesk' })), h("ir-menu-item", { key: 'ae3511197285048cb841dd7f411313cb7d0817bf', href: "acratesallotment.aspx" }, t('Lcz_Inventory', { fallback: 'Inventory' })), h("ir-menu-item", { key: 'bab42dbc195bf93be3ecca8d019a820d1c4494a3', href: "frontdesk.aspx" }, t('Lcz_Frontdesk', { fallback: 'Frontdesk' })), h("wa-divider", { key: '45ce2e8a0c483772c005d3e2a311e63063638a6c' }), h("p", { key: 'c3d78fd731cf9d2a472a9ebd21d34ec01834a256', style: { margin: '0', marginBottom: '0.5rem' } }, t('Lcz_Property', { fallback: 'Property' })), h("ir-menu-item", { key: 'cb7722acf7f86cf29efbb731710220872c59a5c0', slot: "summary" }, t('Lcz_Property', { fallback: 'Property' })), h("ir-menu-item", { key: 'cb85edb8497be607fd45f1501e4acbe28640feea', href: "acdashboard.aspx" }, t('Lcz_Dashboard', { fallback: 'Dashboard' })), h("ir-menu-item", { key: '0da2dcccfc96141f1554db32b2496fa461447f60', href: "frontdesk.aspx" }, t('Lcz_Frontdesk', { fallback: 'Frontdesk' })), h("ir-menu-item", { key: 'c5dae9fdbb833b31a9e8d2d2d1e43f8b29756eac', href: "acratesallotment.aspx" }, t('Lcz_Inventory', { fallback: 'Inventory' })), h("ir-menu-group", { key: '07b2431ba5743a951afbcf82adf81e506bcefbe9', groupName: "sub-property" }, h("ir-menu-item", { key: '926a865962fb70baee78abd442ffa4d3eba0cebc', slot: "summary" }, t('Lcz_Marketing', { fallback: 'Marketing' })), h("ir-menu-item", { key: 'f9174482275d96b040f08ddfb74890d501b6fd97', href: "acpromodiscounts.aspx" }, t('Lcz_Discounts', { fallback: 'Discounts' })), h("ir-menu-item", { key: '756190a658b60176491a45968a5219add6953196', href: "acautomatedemails.aspx" }, t('Lcz_AutomatedEmails', { fallback: 'Automated Emails' }))), h("ir-menu-group", { key: '4bcff5c1f7b11e3944f5ec1fb8dd7c0e6f3277bb', groupName: "sub-property" }, h("ir-menu-item", { key: '8f47bd90a6141f592d998b53a347e0cf943d805f', slot: "summary" }, t('Lcz_Bookings', { fallback: 'Bookings' })), h("ir-menu-item", { key: '89103f6aebd367c3fbbdaa6e1bab8b84f1b89bcf', href: "/acbookinglist.aspx" }, t('Lcz_BookingsList', { fallback: 'Bookings List' })), h("ir-menu-item", { key: 'e6ed21c6935ddc5255b07d4a3465a245020adf07', href: "/AcArrivals.aspx" }, t('Lcz_CheckIns', { fallback: 'Check-ins' })), h("ir-menu-item", { key: '2acf444e1db49d7139e3e1d8ecdfe99fb8502a38', href: "/AcDepartures.aspx" }, t('Lcz_CheckOuts', { fallback: 'Check-outs' }))), h("ir-menu-group", { key: 'c0b539f2c9c23ee54d1f06f0325641ad3f00d998', groupName: "sub-property" }, h("ir-menu-item", { key: '6e8fdc8fd20a4b9e8275a4f905766e7890720540', slot: "summary" }, t('Lcz_Settings', { fallback: 'Settings' })), h("ir-menu-item", { key: '7d57cffc1734f61977db305ec3985153104ee230', href: "acgeneral.aspx" }, t('Lcz_GeneralInfo', { fallback: 'General Info' })), h("ir-menu-item", { key: 'c7df4c7d37c52ff8a587ae82b4175e60db004416', href: "acamenities.aspx", badge: "    \u062C\u062F\u064A\u062F" }, "\u0627\u0644\u0645\u0631\u0627\u0641\u0642 \u0648\u0627\u0644\u062E\u062F\u0645\u0627\u062A"), h("ir-menu-item", { key: '9be1a08fe493827dd301cef9ec9b8d540fb14fb4', href: "acdescriptions.aspx" }, t('Lcz_Descriptions', { fallback: 'Descriptions' })), h("ir-menu-item", { key: '9b3188f85c091c3bdffc02a1d934696ef2824411', href: "acconcan.aspx" }, t('Lcz_Policies', { fallback: 'Policies' })), h("ir-menu-item", { key: '639c542483ef4e6897133ba3b158e8a732cc1c08', href: "accommtax.aspx" }, t('Lcz_MoneyMatters', { fallback: 'Money Matters' })), h("ir-menu-item", { key: '4a8abedeb7d32fba6b94faa4420d9605794af718', href: "acroomcategories.aspx" }, t('Lcz_RoomsAndRatePlans', { fallback: 'Rooms & Rate Plans' })), h("ir-menu-item", { key: '68f516d2e776fac02c22cdebabcccd1082b2eb6c', href: "ACHousekeeping.aspx" }, t('Lcz_HouseKeepingAndCheckInSetup', { fallback: 'Housekeeping & Check-In Setup' })), h("ir-menu-item", { key: 'd0065f4b97da6f42f06995943aa48b5a2e6a7914', href: "actravelagents.aspx" }, t('Lcz_AgentsAndGroups', { fallback: 'Agents and Groups' })), h("ir-menu-item", { key: '51871135ab22e93637bf8bc098248906f0a96f6f', href: "acimagegallery.aspx" }, t('Lcz_ImageGallery', { fallback: 'Image Gallery' })), h("ir-menu-item", { key: '7727464a2af1df239ab85555522690bdde874673', href: "acpickups.aspx" }, t('Lcz_PickupServices', { fallback: 'Pickup Services' })), h("ir-menu-item", { key: '9454013743d2901f4a0e0b700da91700b68a22b1', href: "acintegrations.aspx" }, t('Lcz_Integrations', { fallback: 'Integrations' })), h("ir-menu-item", { key: 'edf06414358ae30e40ab8e9f2effea91007c450d', href: "acthemingwebsite.aspx" }, t('Lcz_ISpace', { fallback: 'iSPACE' })), h("ir-menu-item", { key: 'd3f5926ecd6be9bea4ea5176c0067f17ee652822', href: "acigloochannel.aspx" }, t('Lcz_IChannel', { fallback: 'iCHANNEL' })), h("ir-menu-item", { key: '5cdec7541c60830b713c9b7c305b26ab7a54ae65', href: "iSwitch.aspx" }, t('Lcz_ISwitch', { fallback: 'iSWITCH' }))), h("ir-menu-group", { key: 'd50cd4350cf4a93358c84673c135d44ba744ddfc', groupName: "sub-property" }, h("ir-menu-item", { key: 'b00dd923ac399223de207d70cea28763bf4bd026', slot: "summary" }, t('Lcz_Reports', { fallback: 'Reports' })), h("ir-menu-item", { key: '9556a2ba307d900ba4e3f59733f29ebecd6eb46e', href: "ACHousekeepingTasks.aspx" }, t('Lcz_HousekeepingTasks', { fallback: 'Housekeeping Tasks' })), h("ir-menu-item", { key: 'ceff55f14d786adcef11462bccd2be5497d0da60', href: "acmemberlist.aspx" }, t('Lcz_Guests', { fallback: 'Guests' })), h("ir-menu-item", { key: 'aef2669ad536fe4dbac994fcca0685f15bed739b', href: "acsalesstatistics.aspx" }, t('Lcz_SalesStatistics', { fallback: 'Sales Statistics' })), h("ir-menu-item", { key: '514e3435d6fc334fbc11a084bc84084155fffcc7', href: "acsalesbychannel.aspx" }, t('Lcz_SalesByChannel', { fallback: 'Sales by Channel' })), h("ir-menu-item", { key: 'd86d3226972926c19fe2b3c1571a0f6e0546edf7', href: "acsalesbycountry.aspx" }, t('Lcz_SalesByCountry', { fallback: 'Sales by Country' })), h("ir-menu-item", { key: '7bf2d05f836da52f980a41546f5fbef0a64db281', href: "ACDailyOccupancy.aspx" }, t('Lcz_DailyOccupancy', { fallback: 'Daily Occupancy' })), h("ir-menu-item", { key: '0802697c388e72bba8d4ea8a82ef44ed57d05abc', href: "acaccountingreport.aspx" }, t('Lcz_AccountingReport', { fallback: 'Accounting Report' })), h("ir-menu-item", { key: '4d781d9e67b7a51f80c18f3b0add547b8b16e813', href: "/", selected: true, id: "hello" }, "Hello"))), h("div", { key: 'fe21ed74f021dba85f6fa374688872d7047efd5b', class: "menu-footer", slot: "footer", style: { textAlign: 'start' } }, h("h4", { key: 'ae29bc30e1503142afc8da0e431f3fb1a2797bc9' }, "A35"), h("span", { key: '45b47181f61563e949525a48294a5a631ed37b95', style: { fontSize: '0.875rem' } }, "lorem@noemail.com"))), h("div", { key: '7dbd13858e42095a906cf8e51d5abb4d9d06eeb9' }, h("ir-translatable-textarea", { key: '74ebe7ea4f147a4ae8e93863b3a7aed637de2f51' }), h("ir-pms-payment-due-alert", { key: 'b561c69eb71b254eeb6cbcf19b3cf886d228da00', propertyid: this.propertyid ? Number(this.propertyid) : null, ticket: this.ticket }), h("div", { key: 'f6e48408226681271a57e2883a5bc6347860e5f8', style: { height: '200vh', padding: '1rem', background: 'white' } }, h("div", { key: '40bbfa259eea74e7fb416e2ed9334eff5d5fd1c1', class: 'd-flex' }, h("ir-input", { key: '27118699851716a655aa0c252691f40ee3f4926b', label: "Hello world", size: "s" }), h("ir-text-editor", { key: '7bb659396e7a2da8959dbe5d90fac80b4c43a269', size: "s", hint: "lola", label: "Hello world" })), h("ir-text-editor", { key: '8bc31f7ebd0172b626692881522f9b11bc32e130', size: 'm', toolbarConfig: {
                undo: true,
                redo: true,
                color: true,
                align: true,
                background: true,
                link: true,
                list: ['bullet', 'ordered'],
            }, onTextChange: e => console.log(e.detail), appearance: 'filled', label: "Hello world" }), h("ir-text-editor", { key: '536eee27502a4ad9c8923bd171e39a8a2211bf94', size: "xl", appearance: 'filled-outlined', label: "Hello world" })), h("ir-input", { key: '47de34af8ce3c086407802b4691b99a89d564130', mask: "price" }))));
    }
    static get is() { return "ir-pms-page"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-pms-page.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-pms-page.css"]
        };
    }
    static get properties() {
        return {
            "propertyid": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "propertyid"
            },
            "ticket": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "ticket"
            },
            "language": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "language",
                "defaultValue": "'en'"
            }
        };
    }
    static get states() {
        return {
            "notifications": {}
        };
    }
    static get watchers() {
        return [{
                "propName": "language",
                "methodName": "languageChanged"
            }];
    }
}
