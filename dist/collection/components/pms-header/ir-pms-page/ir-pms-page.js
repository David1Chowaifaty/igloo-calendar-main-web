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
        return (h("div", { key: '04d755b42bc5ea96769c3403fd1d5bbffe4dc634' }, h("ir-interceptor", { key: 'b0ab9ba54a7911c91b0a192a3778726fb31728c0' }), h("ir-toast", { key: '6ec7a5add41f4b20eafb12ada6efdfffe6052024' }), h("header", { key: '63b751afb905c3601afca2de7205a10214c219aa', class: "app-header", dir: "rtl" }, h("div", { key: '79a40419b1b6541f75dd3a2293572b29594f3e78', class: "app-header__left" }, h("ir-custom-button", { key: '5feae498763f92dc348b2e63b4d4b84255de54ca', onClickHandler: () => this.menuDrawerRef.openDrawer(), size: "s", appearance: "plain", variant: "neutral", class: "header-action" }, h("wa-icon", { key: '5b651a43cd2c414a2c9a370deb99ad026eed3049', name: "bars", style: { fontSize: '1.2rem' } })), h("ir-property-switcher", { key: '5cade0d246182af46aabaa5454dca09dd6ae2f66', ticket: this.ticket })), h("div", { key: 'e6274adbdded96f26bb74ae2c26ec9a6b1e9ca40', class: "app-header__center" }, h("ir-pms-search", { key: '7b8bba9a7f370149751e7fbe4a3adc184d561d7c', "onCombobox-select": e => {
                console.log(e.detail);
            }, ticket: this.ticket, propertyid: this.propertyid, language: this.language, class: "header-search" })), h("div", { key: '1bd2146d0cc92a9067e47c9274ccd1095e15fccd', class: "app-header__right" }, h("ir-booking-new-form", { key: 'ec149a57c15430ee941ea76e884fed77032495b1', dir: "rtl", language: "ar", ticket: this.ticket, "prop:propertyid": this.propertyid }, h("ir-custom-button", { key: '8a4328b0edb4c2cbf78b42417f2c785b7aa05e7e', slot: "trigger", id: "add-booking-btn", size: "s", appearance: "plain", variant: "brand" }, h("wa-icon", { key: '442267420c890aa104221a1f2b5e928328ed567b', name: "circle-plus", style: { fontSize: '1.2rem' } }))), h("wa-tooltip", { key: '1bf765f3c145314274dec8990a045d1e663a3d76', for: "add-booking-btn" }, t('Lcz_NewBooking', { fallback: 'New booking' })), h("ir-custom-button", { key: '9fd758fb795f393029d82cff6800c89f42bc4dc9', id: "calendar-btn", href: "/frontdesk.aspx", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: '17797d872e977d4581b23cdacbca36fee0a19759', name: "calendar", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: '21d814d9f07d981d02571de3ba8e801a46f27eda', for: "calendar-btn" }, t('Lcz_Calendar', { fallback: 'Calendar' })), h("ir-custom-button", { key: 'e65f307a0f3a45a60d78dc7dfac20b16802aa6df', href: "/acbookinglist.aspx", id: "rooms-btn", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: 'bd9e7df1e14c9898366f92c3060d56c9ea2a2c9d', name: "bed", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: 'a02f57ebd970114f50eb314df070d23bc6359703', for: "rooms-btn" }, t('Lcz_Bookings', { fallback: 'Bookings' })), h("ir-custom-button", { key: 'f11d9a214065b6b3bc01389cda667aacb30070c6', id: "departures-btn", href: "AcDepartures.aspx", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: 'cc223163ec9cab58956c662ab602616edcbd7143', name: "plane-departure", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: '6008939e4618eab2a01333eff88207d83e94f022', for: "departures-btn" }, t('Lcz_CheckOuts', { fallback: 'Check-outs' })), h("ir-custom-button", { key: 'c844036f23a1f7169815945bbd6d5bfcbedef33d', href: "/AcArrivals.aspx", id: "arrivals-btn", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: '4cdac9383d2b5a8d1a5083b0c1da055d83ac6572', name: "plane-arrival", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: '1b635985f0b79fb49794b5ad3d0d697af4adcfaa', for: "arrivals-btn" }, t('Lcz_CheckIns', { fallback: 'Check-ins' })), h("ir-notifications", { key: 'eedd50ac02c811b2a9d3a1fb2c83d896176cc026', propertyid: this.propertyid, ticket: this.ticket }), h("wa-dropdown", { key: '5ca1010c74785054eb37000ee82764143b64210a' }, h("wa-avatar", { key: 'fa26c2de418a8ac8060a067180e63003ec8c49e9', slot: "trigger", style: { '--size': '2rem', 'marginInlineStart': '0.5rem' } }), h("wa-dropdown-item", { key: '1579b4dd1c08d98e2b6125b8ae8e5905559cbfab' }, h("wa-icon", { key: '0e06232e9054eb9de27509ee61430ced528f62bc', slot: "icon", name: "globe" }), t('Lcz_ViewYourWebsite', { fallback: 'View Your Website' })), h("wa-dropdown-item", { key: '20ad25731a8ddf52655878e434d23056c47e968f' }, h("wa-icon", { key: '8853df8e9936cb1b0c54c567f4387a60ea3f65de', slot: "icon", name: "arrow-up-right-from-square" }), "bookingmystay.com/A35"), h("wa-dropdown-item", { key: 'b777ec55a80d7103480247438fd1e6eb22bbc8a5', disabled: true }, h("wa-icon", { key: 'c23f801508e817a3971508b11a24724e5436af56', slot: "icon", name: "hashtag" }), "Property ID: 42"), h("wa-divider", { key: 'c54f4a44c02515323cc91847f4a7c879e6152b46' }), h("wa-dropdown-item", { key: '6bab9558379caf6e42bf81993535504bdfb9dc8b' }, h("wa-icon", { key: 'b089a0a93366b8a378be550fe4b28e6c66930131', slot: "icon", name: "users" }), t('Lcz_ExtranetUsers', { fallback: 'Extranet Users' })), h("wa-dropdown-item", { key: '507bd24620c6c67d8f345b11a903990732a174f6' }, h("wa-icon", { key: '11209b0b340d79051516babb8e718af3ee0b10d2', slot: "icon", name: "lock" }), t('Lcz_ChangePassword', { fallback: 'Change Password' })), h("wa-divider", { key: '530176775c0e750c81fd7a92816bbd1083d9a1ac' }), h("wa-dropdown-item", { key: '418becd703c0b8dbe621ad7b07676c4450b4197b' }, h("wa-icon", { key: '70015321280ded0180c15ef4fd2a76494b5407df', slot: "icon", name: "wallet" }), t('Lcz_Billing', { fallback: 'Billing' })), h("wa-divider", { key: '379a7f47d3890224a4a46c70850137c50fe3eaf2' }), h("wa-dropdown-item", { key: '92a93294dab1951c6a9a41d86dc18a6b7018461a', variant: "danger" }, h("wa-icon", { key: '54f8ccef5aa48bed0c7ad828866cb5ce0e2831cf', slot: "icon", name: "power-off" }), t('Lcz_Logout', { fallback: 'Logout' }))))), h("ir-menu-drawer", { key: '97d8381a09f3bccdc44ffc4bf17b2421f12adf87', dir: "rtl", ref: el => (this.menuDrawerRef = el) }, h("div", { key: '68ddaad5be9e3155b8579886cef94929ce940e16', slot: "label" }, h("img", { key: '64f53f7c5826443ebc399ef5433ac59c8870aba8', style: { height: '24px' }, src: "\thttps://x.igloorooms.com/app-assets/images/logo/logo-dark.png", alt: "" })), h("ir-menu", { key: 'bfca0e2a1fb81729c842891d8923f4021491daaf', dir: "rtl" }, h("ir-property-switcher", { key: '6608a5526309105bc3676efa3cce65ac388bf9be', ticket: this.ticket }), h("ir-menu-item", { key: 'bc2276c2d3b13c2541f6d1871a417c7fb8f62328', slot: "summary" }, t('Lcz_Property', { fallback: 'Property' })), h("ir-menu-item", { key: '67bb29f25aec014de689647ed52260eadf83fbff', href: "acdashboard.aspx" }, t('Lcz_Dashboard', { fallback: 'Dashboard' })), h("ir-menu-item", { key: '95aed40901aba00ed90b58578a7b46d597f80857', href: "frontdesk.aspx" }, t('Lcz_Frontdesk', { fallback: 'Frontdesk' })), h("ir-menu-item", { key: '9514c56d2771f9792365855b9e103fb617e7e4cc', href: "acratesallotment.aspx" }, t('Lcz_Inventory', { fallback: 'Inventory' })), h("ir-menu-item", { key: 'b27a54a0fdf1b90da46cc7ef930f05d8cf725b98', href: "frontdesk.aspx" }, t('Lcz_Frontdesk', { fallback: 'Frontdesk' })), h("wa-divider", { key: 'f3ad925abb8d1b4ff0c54457610ee230596ff847' }), h("p", { key: '2678fab1fc05117d5c18fd65db5857309e3111dc', style: { margin: '0', marginBottom: '0.5rem' } }, t('Lcz_Property', { fallback: 'Property' })), h("ir-menu-item", { key: '40e4221abcedc6301548f7c92a5394cc90a5594b', slot: "summary" }, t('Lcz_Property', { fallback: 'Property' })), h("ir-menu-item", { key: '409950a7921249250e1d0d9ed46841fab707160f', href: "acdashboard.aspx" }, t('Lcz_Dashboard', { fallback: 'Dashboard' })), h("ir-menu-item", { key: 'be0474899cbfc01dcab2522a69cf39e48f9d5de5', href: "frontdesk.aspx" }, t('Lcz_Frontdesk', { fallback: 'Frontdesk' })), h("ir-menu-item", { key: 'acd470df1a8673e1161460f833f542dad0075e52', href: "acratesallotment.aspx" }, t('Lcz_Inventory', { fallback: 'Inventory' })), h("ir-menu-group", { key: '5e9c470444a85f048c5f1fb5ead2422a416945df', groupName: "sub-property" }, h("ir-menu-item", { key: 'fdf6d11a356fb02ff3e927d92700a029db498f9e', slot: "summary" }, t('Lcz_Marketing', { fallback: 'Marketing' })), h("ir-menu-item", { key: '9db8ffddadc6b1317bc0ae60986acf4a8d3f85bd', href: "acpromodiscounts.aspx" }, t('Lcz_Discounts', { fallback: 'Discounts' })), h("ir-menu-item", { key: '656f1f30e4831811bd35b723b5e89e2f862ea6f3', href: "acautomatedemails.aspx" }, t('Lcz_AutomatedEmails', { fallback: 'Automated Emails' }))), h("ir-menu-group", { key: '43eb9b9346728e1e325a5bc3f5e4974a441af6fa', groupName: "sub-property" }, h("ir-menu-item", { key: '8d511fe7269b37bac28efdc4d387ccaabbeeff23', slot: "summary" }, t('Lcz_Bookings', { fallback: 'Bookings' })), h("ir-menu-item", { key: 'bac834cb42092be70dd0823f813c4a0fdcdd3383', href: "/acbookinglist.aspx" }, t('Lcz_BookingsList', { fallback: 'Bookings List' })), h("ir-menu-item", { key: 'dc2c4b729fd7022254b561e7826188088fdd045f', href: "/AcArrivals.aspx" }, t('Lcz_CheckIns', { fallback: 'Check-ins' })), h("ir-menu-item", { key: 'd46ee7169b88a085cb63d881d490fed5a44c8ab7', href: "/AcDepartures.aspx" }, t('Lcz_CheckOuts', { fallback: 'Check-outs' }))), h("ir-menu-group", { key: 'c504b61e9bb679efdc5ec13da7344aecf696afbc', groupName: "sub-property" }, h("ir-menu-item", { key: 'ac3d2927523cb918ea64bf795e45cf019481a47d', slot: "summary" }, t('Lcz_Settings', { fallback: 'Settings' })), h("ir-menu-item", { key: '716bb90625571e2fe3df1b2e6548604de6f72b9d', href: "acgeneral.aspx" }, t('Lcz_GeneralInfo', { fallback: 'General Info' })), h("ir-menu-item", { key: '3336f107205cfd7a8ba46a0158bb327de6c3f157', href: "acamenities.aspx", badge: "    \u062C\u062F\u064A\u062F" }, "\u0627\u0644\u0645\u0631\u0627\u0641\u0642 \u0648\u0627\u0644\u062E\u062F\u0645\u0627\u062A"), h("ir-menu-item", { key: 'f67f12c3d0d870520517ccdd5d5e1f528d84249e', href: "acdescriptions.aspx" }, t('Lcz_Descriptions', { fallback: 'Descriptions' })), h("ir-menu-item", { key: 'b9363720bc88995503d508cc5c99750ee3fb6f50', href: "acconcan.aspx" }, t('Lcz_Policies', { fallback: 'Policies' })), h("ir-menu-item", { key: '52f68cad2ebf98d070ddc6b05fea977cbea014c0', href: "accommtax.aspx" }, t('Lcz_MoneyMatters', { fallback: 'Money Matters' })), h("ir-menu-item", { key: '8e2c816f8449390de0201a91defb163c696c29cc', href: "acroomcategories.aspx" }, t('Lcz_RoomsAndRatePlans', { fallback: 'Rooms & Rate Plans' })), h("ir-menu-item", { key: '446e8156131eaa1e43d78cdc373dd8b5aa186ee0', href: "ACHousekeeping.aspx" }, t('Lcz_HouseKeepingAndCheckInSetup', { fallback: 'Housekeeping & Check-In Setup' })), h("ir-menu-item", { key: '88a32cb0c3a1566df9dea49bbc393582e836f52a', href: "actravelagents.aspx" }, t('Lcz_AgentsAndGroups', { fallback: 'Agents and Groups' })), h("ir-menu-item", { key: 'ffa93c8bb02ceb2c4d527a9bf8d0ce807d10bf52', href: "acimagegallery.aspx" }, t('Lcz_ImageGallery', { fallback: 'Image Gallery' })), h("ir-menu-item", { key: '4a2ee4f7e19b64b90884de9a2741e37a4e1c3c8a', href: "acpickups.aspx" }, t('Lcz_PickupServices', { fallback: 'Pickup Services' })), h("ir-menu-item", { key: 'e864ab2f9ff7998a94da554486dd6b5cefc89c14', href: "acintegrations.aspx" }, t('Lcz_Integrations', { fallback: 'Integrations' })), h("ir-menu-item", { key: 'eef8776b7fead8369e7dd101a1cc2032ee1ce35a', href: "acthemingwebsite.aspx" }, t('Lcz_ISpace', { fallback: 'iSPACE' })), h("ir-menu-item", { key: '773d6b11f13367910fa1e8c59dd0a2cd53888063', href: "acigloochannel.aspx" }, t('Lcz_IChannel', { fallback: 'iCHANNEL' })), h("ir-menu-item", { key: 'b6c29c373774e041f43bd32c679d8c7902ffc2b5', href: "iSwitch.aspx" }, t('Lcz_ISwitch', { fallback: 'iSWITCH' }))), h("ir-menu-group", { key: '3f4d4018b232f0fb3416b043fba3c42e3056ca38', groupName: "sub-property" }, h("ir-menu-item", { key: 'e9ba10b3ba38165cf7a2fd742d3d09fcc2f04dba', slot: "summary" }, t('Lcz_Reports', { fallback: 'Reports' })), h("ir-menu-item", { key: '52093e7e64931edf9633eb39f2f2013b260b561d', href: "ACHousekeepingTasks.aspx" }, t('Lcz_HousekeepingTasks', { fallback: 'Housekeeping Tasks' })), h("ir-menu-item", { key: '4f37ad85434a3abf63237b0c15e73317e9f1f348', href: "acmemberlist.aspx" }, t('Lcz_Guests', { fallback: 'Guests' })), h("ir-menu-item", { key: '9e5c9c450ee8c6c5329af9fb256e144747ba7b08', href: "acsalesstatistics.aspx" }, t('Lcz_SalesStatistics', { fallback: 'Sales Statistics' })), h("ir-menu-item", { key: 'cd0797a3393d7e2c1f3112f3b16e23d7c0f2261b', href: "acsalesbychannel.aspx" }, t('Lcz_SalesByChannel', { fallback: 'Sales by Channel' })), h("ir-menu-item", { key: 'c194354535a0dece32d1c94333a5417d72af1e83', href: "acsalesbycountry.aspx" }, t('Lcz_SalesByCountry', { fallback: 'Sales by Country' })), h("ir-menu-item", { key: 'b5585233afe5416091a7316ec8033907fc1783c0', href: "ACDailyOccupancy.aspx" }, t('Lcz_DailyOccupancy', { fallback: 'Daily Occupancy' })), h("ir-menu-item", { key: '0408352f2e801d6d380ca53d638248c376f210ef', href: "acaccountingreport.aspx" }, t('Lcz_AccountingReport', { fallback: 'Accounting Report' })), h("ir-menu-item", { key: '26688986087020eeaa6935b96f94af58483b7597', href: "/", selected: true, id: "hello" }, "Hello"))), h("div", { key: '1433f0c719554928fce34badada8933fd3007273', class: "menu-footer", slot: "footer", style: { textAlign: 'start' } }, h("h4", { key: 'd5671fe6238374acf715eefda33a17625a0cf19e' }, "A35"), h("span", { key: '7a18290d0a257c1e8f21ab8f58d746d95eaa187a', style: { fontSize: '0.875rem' } }, "lorem@noemail.com"))), h("div", { key: '90429d1c71364023e0e85664f0ebe34d44962985' }, h("ir-translatable-textarea", { key: 'ba538c9d2aefa2e25bd52310e99547a03b53dbf6' }), h("ir-pms-payment-due-alert", { key: 'd8791a4aaab2ac8a2fdf465725ac6ef3c9021b4f', propertyid: this.propertyid ? Number(this.propertyid) : null, ticket: this.ticket }), h("div", { key: '57cfa178387a39f76b6615c4abd7a8c47d5c268f', style: { height: '200vh', padding: '1rem', background: 'white' } }, h("div", { key: 'da786e73cd2a98fe9cfa5a602ba3b56dd1d84051', class: 'd-flex' }, h("ir-input", { key: '713ca3d424ddc6bc8a1ff518c3cf00d9e5f80d0e', label: "Hello world", size: "s" }), h("ir-text-editor", { key: '41e79b9118970a71340766b2a54ed4e60fab879d', size: "s", hint: "lola", label: "Hello world" })), h("ir-text-editor", { key: '6a49c77f3304199b720664626905592fef9b314a', size: 'm', toolbarConfig: {
                undo: true,
                redo: true,
                color: true,
                align: true,
                background: true,
                link: true,
                list: ['bullet', 'ordered'],
            }, onTextChange: e => console.log(e.detail), appearance: 'filled', label: "Hello world" }), h("ir-text-editor", { key: '2d0849436aea552e2e42f3b7f7bf26bdcf0b87e7', size: "xl", appearance: 'filled-outlined', label: "Hello world" })), h("ir-input", { key: '26eee5bd5c0a4d52b84bf1897b6bce12b9c4b94d', mask: "price" }))));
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
