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
        return (h("div", { key: '9618f4f13b93b256823b9c96b4230cdd6d9cf115' }, h("ir-interceptor", { key: '1eca5b5ebaf4f23ca4801906f302defed75e5308' }), h("ir-toast", { key: 'ae57b2ce25a84a6d232f8d31c8653a2d2e4efc43' }), h("header", { key: '43922a04680d1a92f4054bb4e48bb1c545312d62', class: "app-header", dir: "rtl" }, h("div", { key: '92fb6a947689c6680280aa69e18fdb2ae0755045', class: "app-header__left" }, h("ir-custom-button", { key: '7bf69dbe67e5df07b85466222e26437f8d4d00bb', onClickHandler: () => this.menuDrawerRef.openDrawer(), size: "s", appearance: "plain", variant: "neutral", class: "header-action" }, h("wa-icon", { key: 'b31f637ef703fc09518bd0f701ab24b298ddd760', name: "bars", style: { fontSize: '1.2rem' } })), h("ir-property-switcher", { key: '0f29452d36d1b8fe75b5a02161586b7be1340f51', ticket: this.ticket })), h("div", { key: '0eeed7376ad235fba384a78e1b97102476c04d29', class: "app-header__center" }, h("ir-pms-search", { key: 'd6acb764d18eb7d7eeb060fcc7dd94c7aafde3fc', "onCombobox-select": e => {
                console.log(e.detail);
            }, ticket: this.ticket, propertyid: this.propertyid, language: this.language, class: "header-search" })), h("div", { key: '2cd2cc1a3e7b6d0fdc7146c8f7948a1b81dc7d67', class: "app-header__right" }, h("ir-booking-new-form", { key: '915244efd4d0670afab9798c9dd5dd179a3eb1b8', dir: "rtl", language: "ar", ticket: this.ticket, "prop:propertyid": this.propertyid }, h("ir-custom-button", { key: '7ebb62c9ca93a48f1b989eac0ff1a9c1c80bb021', slot: "trigger", id: "add-booking-btn", size: "s", appearance: "plain", variant: "brand" }, h("wa-icon", { key: '5c1134133658e5ddfc3cf848d59b483e71f6c2b3', name: "circle-plus", style: { fontSize: '1.2rem' } }))), h("wa-tooltip", { key: '4d8276b110557f09bfb5677c4fe6088f5bd43239', for: "add-booking-btn" }, t('Lcz_NewBooking', { fallback: 'New booking' })), h("ir-custom-button", { key: '80d50823746b1f6db1f804c2f88e996a31a04f75', id: "calendar-btn", href: "/frontdesk.aspx", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: 'a50a930016f7f3f043371654a627ef4513937b3d', name: "calendar", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: '49c31f3a4d8a015ed8a262ce0323806aaf19acd3', for: "calendar-btn" }, t('Lcz_Calendar', { fallback: 'Calendar' })), h("ir-custom-button", { key: '9c1b1aa1c211f94817652878935b875f2317c4b3', href: "/acbookinglist.aspx", id: "rooms-btn", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: '6ac50bd28eb3a9972def913a21a0ef555b15ded3', name: "bed", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: '62081eb8fb84205659b904e4461301898ecae163', for: "rooms-btn" }, t('Lcz_Bookings', { fallback: 'Bookings' })), h("ir-custom-button", { key: '2dbac44170b3874a6127ef0ced2055fcf73920ce', id: "departures-btn", href: "AcDepartures.aspx", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: '1d07bf3801eb4b5a04d713c37b63c520b62ad8d0', name: "plane-departure", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: '458b415dea255010dcb25697a319dc2ae1f6be97', for: "departures-btn" }, t('Lcz_CheckOuts', { fallback: 'Check-outs' })), h("ir-custom-button", { key: '7b169a7300bbc95d5f5e61dbbb849a3993d2d855', href: "/AcArrivals.aspx", id: "arrivals-btn", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: '79fce29088ab9cf566a433b1018d81b52c745fc0', name: "plane-arrival", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: '5bf8e09936cecb72475ed740d730bc3bd5dec55d', for: "arrivals-btn" }, t('Lcz_CheckIns', { fallback: 'Check-ins' })), h("ir-notifications", { key: 'd796dc87d2f295a8a2ad5127ff9236788161ddde', propertyid: this.propertyid, ticket: this.ticket }), h("wa-dropdown", { key: '6ed213132e4da2d8e1123a1af87580abd74e89eb' }, h("wa-avatar", { key: 'ff9881afcf4a917411d7d3e531be523e9295031d', slot: "trigger", style: { '--size': '2rem', 'marginInlineStart': '0.5rem' } }), h("wa-dropdown-item", { key: 'd45d23bde7e94477761e1288f06e8d4b39939d40' }, h("wa-icon", { key: '3e15717ad3b6898f7223d28a764c23d614e9434b', slot: "icon", name: "globe" }), t('Lcz_ViewYourWebsite', { fallback: 'View Your Website' })), h("wa-dropdown-item", { key: 'f8b1f56234bc6c753f8b630a6f2d0d8f27b8cc57' }, h("wa-icon", { key: '41abf18133cb44ca2973cac97f18c8817bb0ad90', slot: "icon", name: "arrow-up-right-from-square" }), "bookingmystay.com/A35"), h("wa-dropdown-item", { key: 'c4068e2c679905fe5ec39078fa2bcd6cb4bb3367', disabled: true }, h("wa-icon", { key: 'cbe208b6fd9d89ff271dd76487b0b1d839e88c8d', slot: "icon", name: "hashtag" }), "Property ID: 42"), h("wa-divider", { key: '3598dbaf84f6c0a7f474c27d71aec83abc8427ee' }), h("wa-dropdown-item", { key: '2a97a241d4fbd44456af30357cca4b72bb032549' }, h("wa-icon", { key: '0bab43ade4681a33592a02086a773af61f751de9', slot: "icon", name: "users" }), t('Lcz_ExtranetUsers', { fallback: 'Extranet Users' })), h("wa-dropdown-item", { key: 'a8b8e7f4000fa4d8e5f04bea0ee0646ffcd0a753' }, h("wa-icon", { key: 'b88398bce752bc5198e78418c191aeb884486c64', slot: "icon", name: "lock" }), t('Lcz_ChangePassword', { fallback: 'Change Password' })), h("wa-divider", { key: '82fac2473ee2a2d7750d0b8c062f3f99fb647766' }), h("wa-dropdown-item", { key: 'e5245a1c36ec8042f54a40f5aeba1eb265f59462' }, h("wa-icon", { key: '48e0e26ce999e378c898f422644453d8077705c1', slot: "icon", name: "wallet" }), t('Lcz_Billing', { fallback: 'Billing' })), h("wa-divider", { key: '46e2262c7bf53f81b8e8e6174e581b5c1fa2ac41' }), h("wa-dropdown-item", { key: '904184001e125c58c6e8e9a98d21b733d5ffb671', variant: "danger" }, h("wa-icon", { key: 'dd7efd588918fcf6f831d414d22c158a06454bef', slot: "icon", name: "power-off" }), t('Lcz_Logout', { fallback: 'Logout' }))))), h("ir-menu-drawer", { key: '20ca4bc8ee126f4d954c1d56eab3ee9ec867e438', dir: "rtl", ref: el => (this.menuDrawerRef = el) }, h("div", { key: 'cdfabd97dd1d3acefb7cb2e6d70f1cd48db989fe', slot: "label" }, h("img", { key: 'e30da8aacdf1b6f30ad2b4b0046a166a90571583', style: { height: '24px' }, src: "\thttps://x.igloorooms.com/app-assets/images/logo/logo-dark.png", alt: "" })), h("ir-menu", { key: '2eddc945073de8b34e60a0734a6a8c5e6f6693db', dir: "rtl" }, h("ir-property-switcher", { key: '602208c727aac62c9850d7fd65ab76468b488dae', ticket: this.ticket }), h("ir-menu-item", { key: 'a811aec2fc9529ae2eb81fbde5022228f2fdbc1d', slot: "summary" }, t('Lcz_Property', { fallback: 'Property' })), h("ir-menu-item", { key: 'bc7c3b2d453a05211a6e1d3e292cccf2f1a44d01', href: "acdashboard.aspx" }, t('Lcz_Dashboard', { fallback: 'Dashboard' })), h("ir-menu-item", { key: '04efe97ad1877ae2415761865530fdf26a089948', href: "frontdesk.aspx" }, t('Lcz_Frontdesk', { fallback: 'Frontdesk' })), h("ir-menu-item", { key: '27ac5773f65674225f45a570d1a7046297be814d', href: "acratesallotment.aspx" }, t('Lcz_Inventory', { fallback: 'Inventory' })), h("ir-menu-item", { key: '64a2b0e51a6bcdec8df429bfdd0563fe15a2e4fd', href: "frontdesk.aspx" }, t('Lcz_Frontdesk', { fallback: 'Frontdesk' })), h("wa-divider", { key: '7c517a5be6ae38f92825811a2cd5d1cdda00894f' }), h("p", { key: 'e4d5098fb16805b8a374f58096589e21ea426c8d', style: { margin: '0', marginBottom: '0.5rem' } }, t('Lcz_Property', { fallback: 'Property' })), h("ir-menu-item", { key: '700453fcd04e9efe2c3b0ff4bd20038c9203a196', slot: "summary" }, t('Lcz_Property', { fallback: 'Property' })), h("ir-menu-item", { key: '736cb58c31370a700d9383de28a634e820d88cd1', href: "acdashboard.aspx" }, t('Lcz_Dashboard', { fallback: 'Dashboard' })), h("ir-menu-item", { key: '58347a21edfe2b6cb00c14a7d754da12d7daf0df', href: "frontdesk.aspx" }, t('Lcz_Frontdesk', { fallback: 'Frontdesk' })), h("ir-menu-item", { key: '9c94dc2f875ed348f4b167cc8bd61d051e134321', href: "acratesallotment.aspx" }, t('Lcz_Inventory', { fallback: 'Inventory' })), h("ir-menu-group", { key: '4cd2d7f5b4d2e486bc8bed8e197734554f0a6202', groupName: "sub-property" }, h("ir-menu-item", { key: 'c8054a2233600a6101a9792d7649f72a2b091faa', slot: "summary" }, t('Lcz_Marketing', { fallback: 'Marketing' })), h("ir-menu-item", { key: '57420c6174afa204ee881c1c2c29be123cc774b8', href: "acpromodiscounts.aspx" }, t('Lcz_Discounts', { fallback: 'Discounts' })), h("ir-menu-item", { key: 'dde24b29c67bd714ac0806b662142ff547111c7e', href: "acautomatedemails.aspx" }, t('Lcz_AutomatedEmails', { fallback: 'Automated Emails' }))), h("ir-menu-group", { key: '22a6214b6f94a77d38bd004bb8db3f1c95e73a24', groupName: "sub-property" }, h("ir-menu-item", { key: '742a0787cd9aeecd8db1958f8c8fef7c352e7fb3', slot: "summary" }, t('Lcz_Bookings', { fallback: 'Bookings' })), h("ir-menu-item", { key: '495931fd6f24209e4b191ca68216f42cdd6e596e', href: "/acbookinglist.aspx" }, t('Lcz_BookingsList', { fallback: 'Bookings List' })), h("ir-menu-item", { key: '7d180f66b5d40949b4a62c00c6def48d87f78a24', href: "/AcArrivals.aspx" }, t('Lcz_CheckIns', { fallback: 'Check-ins' })), h("ir-menu-item", { key: '176635e02348e14bde5d27e5a9266379b57da6a9', href: "/AcDepartures.aspx" }, t('Lcz_CheckOuts', { fallback: 'Check-outs' }))), h("ir-menu-group", { key: 'ed0405090b53e87c2fb68aad258950e28023de20', groupName: "sub-property" }, h("ir-menu-item", { key: 'e16271c403501c7d236e84c612f625525d5d42b8', slot: "summary" }, t('Lcz_Settings', { fallback: 'Settings' })), h("ir-menu-item", { key: 'd93de2a05c1d90b56e72b481eb1346e9fb891f5f', href: "acgeneral.aspx" }, t('Lcz_GeneralInfo', { fallback: 'General Info' })), h("ir-menu-item", { key: 'eba0e9e832d165418cd75a08800cf78a9950ade4', href: "acamenities.aspx", badge: "    \u062C\u062F\u064A\u062F" }, "\u0627\u0644\u0645\u0631\u0627\u0641\u0642 \u0648\u0627\u0644\u062E\u062F\u0645\u0627\u062A"), h("ir-menu-item", { key: '8657a7d2a9645e0052d189f030ebf06fd8528a0d', href: "acdescriptions.aspx" }, t('Lcz_Descriptions', { fallback: 'Descriptions' })), h("ir-menu-item", { key: '9052db9c29392373b74ef03d2b33b93ff53566d2', href: "acconcan.aspx" }, t('Lcz_Policies', { fallback: 'Policies' })), h("ir-menu-item", { key: 'dd81148a761708a8ec48f0720652ad37193cdfa6', href: "accommtax.aspx" }, t('Lcz_MoneyMatters', { fallback: 'Money Matters' })), h("ir-menu-item", { key: 'fafe9cabf558294a4bff7770af8547fd5bc1abb9', href: "acroomcategories.aspx" }, t('Lcz_RoomsAndRatePlans', { fallback: 'Rooms & Rate Plans' })), h("ir-menu-item", { key: 'eb9a091800011a0b655d91d8a201dba3cff98c9e', href: "ACHousekeeping.aspx" }, t('Lcz_HouseKeepingAndCheckInSetup', { fallback: 'Housekeeping & Check-In Setup' })), h("ir-menu-item", { key: '03ae5e9a72da05193340f2a8fbe7d20fcc0078ea', href: "actravelagents.aspx" }, t('Lcz_AgentsAndGroups', { fallback: 'Agents and Groups' })), h("ir-menu-item", { key: 'ffd0f35e2be4b6864883e694982f2643546101c9', href: "acimagegallery.aspx" }, t('Lcz_ImageGallery', { fallback: 'Image Gallery' })), h("ir-menu-item", { key: '19e692388ae42e7e81d5d3d753fa3c4fb6593aa2', href: "acpickups.aspx" }, t('Lcz_PickupServices', { fallback: 'Pickup Services' })), h("ir-menu-item", { key: '7254a72792512b9fa32e7ffa25d608163c542947', href: "acintegrations.aspx" }, t('Lcz_Integrations', { fallback: 'Integrations' })), h("ir-menu-item", { key: 'ff16362d2aacf861afb84d966493913caf40dbe3', href: "acthemingwebsite.aspx" }, t('Lcz_ISpace', { fallback: 'iSPACE' })), h("ir-menu-item", { key: '9c3636b8926e464707d342f36e630bf93117ff92', href: "acigloochannel.aspx" }, t('Lcz_IChannel', { fallback: 'iCHANNEL' })), h("ir-menu-item", { key: '3bf8e011eb03f46e9d780f1295829c899216111c', href: "iSwitch.aspx" }, t('Lcz_ISwitch', { fallback: 'iSWITCH' }))), h("ir-menu-group", { key: 'a3b729a3c4b00e4cf406dc170fbb956af3074f81', groupName: "sub-property" }, h("ir-menu-item", { key: '47585673c2134858aa4e341aa5d34e262027aebc', slot: "summary" }, t('Lcz_Reports', { fallback: 'Reports' })), h("ir-menu-item", { key: 'd19c14b6b83c615af43eb9aaf59d574753b00c46', href: "ACHousekeepingTasks.aspx" }, t('Lcz_HousekeepingTasks', { fallback: 'Housekeeping Tasks' })), h("ir-menu-item", { key: '5d9597b2aadcebbe30887c5938bd92a043ee4f01', href: "acmemberlist.aspx" }, t('Lcz_Guests', { fallback: 'Guests' })), h("ir-menu-item", { key: 'e0209edc7079259dd087ef5932ffc97270656aed', href: "acsalesstatistics.aspx" }, t('Lcz_SalesStatistics', { fallback: 'Sales Statistics' })), h("ir-menu-item", { key: '391b8b43e28664fc917176389e7f9fed4ec16c88', href: "acsalesbychannel.aspx" }, t('Lcz_SalesByChannel', { fallback: 'Sales by Channel' })), h("ir-menu-item", { key: 'd4d3b930e0cebbcd58641fca95e34f0c9ee9210c', href: "acsalesbycountry.aspx" }, t('Lcz_SalesByCountry', { fallback: 'Sales by Country' })), h("ir-menu-item", { key: '65a3b344ab649176d569dc311f19f3c674b61616', href: "ACDailyOccupancy.aspx" }, t('Lcz_DailyOccupancy', { fallback: 'Daily Occupancy' })), h("ir-menu-item", { key: '1b6edb13f27221c37d0800f53183fcd052647176', href: "acaccountingreport.aspx" }, t('Lcz_AccountingReport', { fallback: 'Accounting Report' })), h("ir-menu-item", { key: '4d20ea35d0e082db5f906dc74ea0ed24ee2b15b8', href: "/", selected: true, id: "hello" }, "Hello"))), h("div", { key: 'c1bbecc95c01f795952f3dc27ee2796d5f004eda', class: "menu-footer", slot: "footer", style: { textAlign: 'start' } }, h("h4", { key: '009f8aab23ce8c7e745504642522b15e6b035c3c' }, "A35"), h("span", { key: 'bc06ddb2198bc81bf7a482a848d7b68a4febfba2', style: { fontSize: '0.875rem' } }, "lorem@noemail.com"))), h("div", { key: '65a99d46704578d8040bdcba6a6655359fecc198' }, h("ir-translatable-textarea", { key: '49f8a534fe069c886f06325f42b633983da6d9bf' }), h("ir-pms-payment-due-alert", { key: 'a4c03e0c0c97ef9c35faf16b997e2265fcbd3e0f', propertyid: this.propertyid ? Number(this.propertyid) : null, ticket: this.ticket }), h("div", { key: 'd977d349720bec39644e2e0f70b0e9a766a5935e', style: { height: '200vh', padding: '1rem', background: 'white' } }, h("div", { key: '8fe5b727c661768bf38663c6c46be7ed1e214740', class: 'd-flex' }, h("ir-input", { key: 'b4cdf792d2e1480da4449942f1041a8c940ef34a', label: "Hello world", size: "s" }), h("ir-text-editor", { key: 'aa3fa32d9370112e8f0056c234c72c9903c6b27e', size: "s", hint: "lola", label: "Hello world" })), h("ir-text-editor", { key: 'a7699556ca86e920e73d5ce25286621660eb8f33', size: 'm', toolbarConfig: {
                undo: true,
                redo: true,
                color: true,
                align: true,
                background: true,
                link: true,
                list: ['bullet', 'ordered'],
            }, onTextChange: e => console.log(e.detail), appearance: 'filled', label: "Hello world" }), h("ir-text-editor", { key: 'c0cd7525e865da39420380bf75bbafcfc5d3a808', size: "xl", appearance: 'filled-outlined', label: "Hello world" })), h("ir-input", { key: '3c85a3f1e9f36864dac399b690c448913ae93218', mask: "price" }))));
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
