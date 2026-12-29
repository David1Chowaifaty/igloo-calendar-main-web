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
        return (h("div", { key: 'fb5558c6ee122ac0b95c7456ea359a41700d3fd1' }, h("ir-interceptor", { key: '0a09d18a45171ebe83149e284c587981358be174' }), h("ir-toast", { key: '3c73c76a75be9f096073c75cb6cc34049faeeea6' }), h("header", { key: '6e8e99ff0d15d743032588b5463940b38aea0787', class: "app-header", dir: "rtl" }, h("div", { key: '780f0f4d811689e7413848a525b30177c4639f74', class: "app-header__left" }, h("ir-custom-button", { key: '2a075329a66c1f10ad65fdf910f30f399d3b3572', onClickHandler: () => this.menuDrawerRef.openDrawer(), size: "s", appearance: "plain", variant: "neutral", class: "header-action" }, h("wa-icon", { key: '4c4d610abb7520c43391b873ed96ab072fc31da0', name: "bars", style: { fontSize: '1.2rem' } })), h("ir-property-switcher", { key: 'ca0710887e2310a82ed1cdd509ab3a1fec190fa9', ticket: this.ticket })), h("div", { key: 'ff3a5623c42b7e39c5381732f9600fbe923a43f1', class: "app-header__center" }, h("ir-pms-search", { key: 'f2846551def4c8d2216077f999fe5d806d11e1c3', "onCombobox-select": e => {
                console.log(e.detail);
            }, ticket: this.ticket, propertyid: this.propertyid, language: this.language, class: "header-search" })), h("div", { key: '023b6f97370c5b705c936c12bac2a697c828ccb7', class: "app-header__right" }, h("ir-booking-new-form", { key: '717de1e65b0409da820fac35168a7ab5a834d197', dir: "rtl", language: "ar", ticket: this.ticket, "prop:propertyid": this.propertyid }, h("ir-custom-button", { key: 'bd1793f906d0aae19d7af0b9d8ad17326ee934a4', slot: "trigger", id: "add-booking-btn", size: "s", appearance: "plain", variant: "brand" }, h("wa-icon", { key: '9e925ba0878e8451fd7297ae47ede327aa74bb76', name: "circle-plus", style: { fontSize: '1.2rem' } }))), h("wa-tooltip", { key: 'a62535c2f4b0b35ee1afc34bc9ed83e6090b67c9', for: "add-booking-btn" }, t('Lcz_NewBooking', { fallback: 'New booking' })), h("ir-custom-button", { key: '6d3df8ca1a9f6175f6b6e03d5debcdd532b2d41a', id: "calendar-btn", href: "/frontdesk.aspx", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: 'c59ec164e052de2ef3559613d9b54cebcc37e216', name: "calendar", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: 'f11cd7f739114d911ea72863677cbded0ccd2188', for: "calendar-btn" }, t('Lcz_Calendar', { fallback: 'Calendar' })), h("ir-custom-button", { key: 'ff348a0cd706bcf9ecf27dea39b5cade8f063c25', href: "/acbookinglist.aspx", id: "rooms-btn", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: 'e2abb5774190938784a4815f8a4cafdbf63c4361', name: "bed", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: '753bcd549ff1e3a980b8d40ed5b86902815ccead', for: "rooms-btn" }, t('Lcz_Bookings', { fallback: 'Bookings' })), h("ir-custom-button", { key: 'c0d8647914b9d5db2a29adc5917cc9bd3b0b933f', id: "departures-btn", href: "AcDepartures.aspx", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: 'f7078b8389b3478d87563b168276a2c0b85f2e74', name: "plane-departure", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: '247fe4b71cd5506e4fce66d31770ebb4924ca3bd', for: "departures-btn" }, t('Lcz_CheckOuts', { fallback: 'Check-outs' })), h("ir-custom-button", { key: '5584145431da5771e0785ca656f3791270a9917f', href: "/AcArrivals.aspx", id: "arrivals-btn", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: 'c8015578e1361ff0c1c4f31eb9c36b3c7d1aab54', name: "plane-arrival", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: '60d6704d37eeddee6074f700b74fc2b5c85884d4', for: "arrivals-btn" }, t('Lcz_CheckIns', { fallback: 'Check-ins' })), h("ir-notifications", { key: 'a83cd63431cb5a175858b0c231498fb17e6d50ae', propertyid: this.propertyid, ticket: this.ticket }), h("wa-dropdown", { key: '4ecebe8e40308d9024194d0debc96b9044868a86' }, h("wa-avatar", { key: 'bb912a86b2893e3e6b3bf0164672b7978d1e6916', slot: "trigger", style: { '--size': '2rem', 'marginInlineStart': '0.5rem' } }), h("wa-dropdown-item", { key: '77eb4e27c68a49c8720b188ae098fde1090748af' }, h("wa-icon", { key: '4c4e7c6a878df6e5d202610dd1e2b74438895149', slot: "icon", name: "globe" }), t('Lcz_ViewYourWebsite', { fallback: 'View Your Website' })), h("wa-dropdown-item", { key: '74501a7220d04f8f634184bdd3704cf1f397b575' }, h("wa-icon", { key: '94c05a9db393cc51ef710f42e60fc28370ecc10a', slot: "icon", name: "arrow-up-right-from-square" }), "bookingmystay.com/A35"), h("wa-dropdown-item", { key: 'a92f12264196783b1f0990c00b1051a7e30f0065', disabled: true }, h("wa-icon", { key: 'b9b973fc9ff1498c13422bfc5006dfb811e858c4', slot: "icon", name: "hashtag" }), "Property ID: 42"), h("wa-divider", { key: '92ea9d37ea431792bd105c466fe184f4a2ae1b81' }), h("wa-dropdown-item", { key: 'e4a1588a76bccb795ec6d568fa85996d927f0caa' }, h("wa-icon", { key: '6113d77ee94a82235f6495d07f72920b6bbbbbf0', slot: "icon", name: "users" }), t('Lcz_ExtranetUsers', { fallback: 'Extranet Users' })), h("wa-dropdown-item", { key: '9fc6c00dbf5d2fea0b8574277e034278eb44ef41' }, h("wa-icon", { key: '992d06d4d95ddef270d1dddd543c3b8ddeab14e4', slot: "icon", name: "lock" }), t('Lcz_ChangePassword', { fallback: 'Change Password' })), h("wa-divider", { key: 'c04f64b4d8ac61327a4844a50244cd86d3628cc1' }), h("wa-dropdown-item", { key: '74eb4bcde6e2a72280282e7a1cb9fe0f7d50ddc5' }, h("wa-icon", { key: 'b328ee56ce508971f77b53bdfb679a276d19a254', slot: "icon", name: "wallet" }), t('Lcz_Billing', { fallback: 'Billing' })), h("wa-divider", { key: '2d7c80fefeca9435459f964b55675fd764bb9908' }), h("wa-dropdown-item", { key: '66410016e0e70ee0a3cbea260be7b60e8241ad16', variant: "danger" }, h("wa-icon", { key: 'a363c742a0ebd2abe9f176ade6130f632e0c8208', slot: "icon", name: "power-off" }), t('Lcz_Logout', { fallback: 'Logout' }))))), h("ir-menu-drawer", { key: '50b619cfae3e04b15e5219508658a8f4cf083221', dir: "rtl", ref: el => (this.menuDrawerRef = el) }, h("div", { key: 'c60214ba97a8ea268959563885056e20aecbe803', slot: "label" }, h("img", { key: 'd8ad187a68ee0aecf24414f2b91ae60842e1b434', style: { height: '24px' }, src: "\thttps://x.igloorooms.com/app-assets/images/logo/logo-dark.png", alt: "" })), h("ir-menu", { key: '4d213c63a62069e0af172547e3613483d1f3a830', dir: "rtl" }, h("ir-property-switcher", { key: 'c04a7cb070b69698cecfe3999e84a1661c963db4', ticket: this.ticket }), h("ir-menu-item", { key: '94be6b8db87fa003f77f45d1f69e62f51aeb6863', slot: "summary" }, t('Lcz_Property', { fallback: 'Property' })), h("ir-menu-item", { key: '6faaed295eff0a07585333314c877eceb144cadb', href: "acdashboard.aspx" }, t('Lcz_Dashboard', { fallback: 'Dashboard' })), h("ir-menu-item", { key: '36affc9ef69d3bbf9469fce4e612e9883fdb0d7f', href: "frontdesk.aspx" }, t('Lcz_Frontdesk', { fallback: 'Frontdesk' })), h("ir-menu-item", { key: 'b68879665d69dce5229b2a00758bbc40b316dc5f', href: "acratesallotment.aspx" }, t('Lcz_Inventory', { fallback: 'Inventory' })), h("ir-menu-item", { key: '37f589f4551af2a54435a08c61e08908cd98cb33', href: "frontdesk.aspx" }, t('Lcz_Frontdesk', { fallback: 'Frontdesk' })), h("wa-divider", { key: '2e444520b0addd32db9f286c9b93d617bf990dad' }), h("p", { key: '2da56a632622e8cea2c4854cbd332ff7c98e78b5', style: { margin: '0', marginBottom: '0.5rem' } }, t('Lcz_Property', { fallback: 'Property' })), h("ir-menu-item", { key: '2b3de3334f38e8618a105d7f6b41b83dc99d921b', slot: "summary" }, t('Lcz_Property', { fallback: 'Property' })), h("ir-menu-item", { key: 'eb81cffaffce7ebebf221f76e587ce178496a493', href: "acdashboard.aspx" }, t('Lcz_Dashboard', { fallback: 'Dashboard' })), h("ir-menu-item", { key: '22670f81b71125b875e2b788ae8c222f12472af7', href: "frontdesk.aspx" }, t('Lcz_Frontdesk', { fallback: 'Frontdesk' })), h("ir-menu-item", { key: 'a6fab2fdfe5d3cf8011df9f039527d4efcb97dd0', href: "acratesallotment.aspx" }, t('Lcz_Inventory', { fallback: 'Inventory' })), h("ir-menu-group", { key: 'c950e4305f6c440ec233708a96e5b7cd4d9282d9', groupName: "sub-property" }, h("ir-menu-item", { key: 'fee820b3e90823ba6576a9d1f7bdba4509eff02d', slot: "summary" }, t('Lcz_Marketing', { fallback: 'Marketing' })), h("ir-menu-item", { key: '90a3407b8a19dcbfbe998508918537eececf5578', href: "acpromodiscounts.aspx" }, t('Lcz_Discounts', { fallback: 'Discounts' })), h("ir-menu-item", { key: 'b20a33fa80f9c426ecc2caec904f10318c0d9869', href: "acautomatedemails.aspx" }, t('Lcz_AutomatedEmails', { fallback: 'Automated Emails' }))), h("ir-menu-group", { key: '4dff39f23cccf5325313bd73d9bac4b853006438', groupName: "sub-property" }, h("ir-menu-item", { key: '265d856fc25fd252a3038bd5bd30cf15e0410f24', slot: "summary" }, t('Lcz_Bookings', { fallback: 'Bookings' })), h("ir-menu-item", { key: '21c086c4c1734cc6e7e8fdc071960881a5d0225d', href: "/acbookinglist.aspx" }, t('Lcz_BookingsList', { fallback: 'Bookings List' })), h("ir-menu-item", { key: '3a8c336a4c77d4b0810881cf9009824a6b3867de', href: "/AcArrivals.aspx" }, t('Lcz_CheckIns', { fallback: 'Check-ins' })), h("ir-menu-item", { key: '2213c4f3bce160a099d6bcffa4673caf7a93d677', href: "/AcDepartures.aspx" }, t('Lcz_CheckOuts', { fallback: 'Check-outs' }))), h("ir-menu-group", { key: '9e4081a2e4045d599fb98fb425067a0e8df528b0', groupName: "sub-property" }, h("ir-menu-item", { key: 'dd8c82b862d94faadfaab4c63105fc359a1e3e62', slot: "summary" }, t('Lcz_Settings', { fallback: 'Settings' })), h("ir-menu-item", { key: 'fbdd8782610ec15270014be6af722f460eb8ea4c', href: "acgeneral.aspx" }, t('Lcz_GeneralInfo', { fallback: 'General Info' })), h("ir-menu-item", { key: '7b9a769dedb031b5e8d28d95a423b8229ea94bc0', href: "acamenities.aspx", badge: "    \u062C\u062F\u064A\u062F" }, "\u0627\u0644\u0645\u0631\u0627\u0641\u0642 \u0648\u0627\u0644\u062E\u062F\u0645\u0627\u062A"), h("ir-menu-item", { key: '4260b62bc43d89198cd992c2e003736f55b2dfe6', href: "acdescriptions.aspx" }, t('Lcz_Descriptions', { fallback: 'Descriptions' })), h("ir-menu-item", { key: '8c2af7a13703056cbe57795f728bf7a6bc7096ce', href: "acconcan.aspx" }, t('Lcz_Policies', { fallback: 'Policies' })), h("ir-menu-item", { key: '35efde1765b5eeba5c1df2539eb8bbe02d590af5', href: "accommtax.aspx" }, t('Lcz_MoneyMatters', { fallback: 'Money Matters' })), h("ir-menu-item", { key: '697c1e8aeca7ef83b1d3f78d8a4cc8a0f8abff00', href: "acroomcategories.aspx" }, t('Lcz_RoomsAndRatePlans', { fallback: 'Rooms & Rate Plans' })), h("ir-menu-item", { key: '5e3a85fd0688eac2cbe97d014086fa8b9a7a1485', href: "ACHousekeeping.aspx" }, t('Lcz_HouseKeepingAndCheckInSetup', { fallback: 'Housekeeping & Check-In Setup' })), h("ir-menu-item", { key: '6d3741d413a761abbaaecb23edeb1f8dc051ed60', href: "actravelagents.aspx" }, t('Lcz_AgentsAndGroups', { fallback: 'Agents and Groups' })), h("ir-menu-item", { key: 'fc9d6df67c3cdf14bc45d4f23bd75106b1a00903', href: "acimagegallery.aspx" }, t('Lcz_ImageGallery', { fallback: 'Image Gallery' })), h("ir-menu-item", { key: 'e04fed9cf5fd727573932e539f63183912eeb794', href: "acpickups.aspx" }, t('Lcz_PickupServices', { fallback: 'Pickup Services' })), h("ir-menu-item", { key: '1d703ff45a7878e259608026cf53adc77453e62a', href: "acintegrations.aspx" }, t('Lcz_Integrations', { fallback: 'Integrations' })), h("ir-menu-item", { key: '1200331e87da77e5ec94c6ca55a09b66b05c32de', href: "acthemingwebsite.aspx" }, t('Lcz_ISpace', { fallback: 'iSPACE' })), h("ir-menu-item", { key: 'a78510ce151dc12260be2192fc333d1b9947b90f', href: "acigloochannel.aspx" }, t('Lcz_IChannel', { fallback: 'iCHANNEL' })), h("ir-menu-item", { key: '852913707e85f38ca937b716e81e4567d1c9bd45', href: "iSwitch.aspx" }, t('Lcz_ISwitch', { fallback: 'iSWITCH' }))), h("ir-menu-group", { key: '8be097f9cd15e07a528af263c6a589acccb88b8f', groupName: "sub-property" }, h("ir-menu-item", { key: 'aa56ff67ce477d6458484872f7a4c804c090f179', slot: "summary" }, t('Lcz_Reports', { fallback: 'Reports' })), h("ir-menu-item", { key: 'ffc82421c62cdddc7dc4265fed2ec10331bf9a68', href: "ACHousekeepingTasks.aspx" }, t('Lcz_HousekeepingTasks', { fallback: 'Housekeeping Tasks' })), h("ir-menu-item", { key: '9b4b43915a0b4ccbfe3ffc08dc2773ec4548b658', href: "acmemberlist.aspx" }, t('Lcz_Guests', { fallback: 'Guests' })), h("ir-menu-item", { key: '995d46a3f1228dc7d5d04e0ffb867184faa55472', href: "acsalesstatistics.aspx" }, t('Lcz_SalesStatistics', { fallback: 'Sales Statistics' })), h("ir-menu-item", { key: 'a4f87966ec79c56f4601b00cb5e9ea59d1d3bd9f', href: "acsalesbychannel.aspx" }, t('Lcz_SalesByChannel', { fallback: 'Sales by Channel' })), h("ir-menu-item", { key: '0966e87a4c2a3389d8fec28ad75fcc627fa0d909', href: "acsalesbycountry.aspx" }, t('Lcz_SalesByCountry', { fallback: 'Sales by Country' })), h("ir-menu-item", { key: 'e6f77ad1b368fa8ac19ee9c894891b0e2805f733', href: "ACDailyOccupancy.aspx" }, t('Lcz_DailyOccupancy', { fallback: 'Daily Occupancy' })), h("ir-menu-item", { key: 'e06f57f32d45a3ce2c0adf3566dbcc0e4642dc4b', href: "acaccountingreport.aspx" }, t('Lcz_AccountingReport', { fallback: 'Accounting Report' })), h("ir-menu-item", { key: '9a43b3e6e4312f3eb1d57e37a4a1422957254a85', href: "/", selected: true, id: "hello" }, "Hello"))), h("div", { key: '72c6bc640b8834775fb769dc2fc1dd77927c8d8b', class: "menu-footer", slot: "footer", style: { textAlign: 'start' } }, h("h4", { key: '1541fc348b9f1c501bed66888fff0a5f44ecd9c7' }, "A35"), h("span", { key: '1adba39d8eae5a5b82a217ad80cd855fb9937030', style: { fontSize: '0.875rem' } }, "lorem@noemail.com"))), h("div", { key: '8bc5d0a3ace3fcc21193ac462d7c78606625ec16' }, h("ir-translatable-textarea", { key: 'f781044caac4d38a8b2baa100bae331e1963f0a2' }), h("ir-pms-payment-due-alert", { key: '401d5fe4b9ddefd200207e2cee3c0747a83112a2', propertyid: this.propertyid ? Number(this.propertyid) : null, ticket: this.ticket }), h("div", { key: '0d9abdcd0a1704739c7ab237f0ba4fb585a4efbe', style: { height: '200vh', padding: '1rem', background: 'white' } }, h("div", { key: '7c08e2272eed765abedb7d942598a8387e317ef2', class: 'd-flex' }, h("ir-input", { key: 'ce308c0a17e67ea7e4496009b930bc838ed4c0ab', label: "Hello world", size: "s" }), h("ir-text-editor", { key: '613116eb3616d3a0c797203dc1e61e3fd84e6564', size: "s", hint: "lola", label: "Hello world" })), h("ir-text-editor", { key: 'cbd501132d69b329231682ac7ee5d44722cc07f6', size: 'm', toolbarConfig: {
                undo: true,
                redo: true,
                color: true,
                align: true,
                background: true,
                link: true,
                list: ['bullet', 'ordered'],
            }, onTextChange: e => console.log(e.detail), appearance: 'filled', label: "Hello world" }), h("ir-text-editor", { key: 'df2f2c94b6052d4441948edf8a304b49812c87f8', size: "xl", appearance: 'filled-outlined', label: "Hello world" })), h("ir-input", { key: '18f62b6f3cb6b69cb70f80a40d024e6847ac8a70', mask: "price" }))));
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
