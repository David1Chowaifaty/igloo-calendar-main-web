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
        return (h("div", { key: 'c49f1081af83900e69db606d0ddfad28e5a498b8' }, h("ir-interceptor", { key: '69a7827e54b553bbda2801a98ebf48023d04bdfb' }), h("ir-toast", { key: 'a9e267e7be9290bfb9f03acc37194e7109181741' }), h("header", { key: '7269eb1fd3bd7982c54889296f842f22283b12b8', class: "app-header", dir: "rtl" }, h("div", { key: '00ff06d0885fc0f557e8bb733e3ce7309e0bdc26', class: "app-header__left" }, h("ir-custom-button", { key: 'b026d46bd1cb64cd9af97431324183ceadf16953', onClickHandler: () => this.menuDrawerRef.openDrawer(), size: "s", appearance: "plain", variant: "neutral", class: "header-action" }, h("wa-icon", { key: '1d5937732ca6aee9ef0a68c8d0eb8120e4a3070b', name: "bars", style: { fontSize: '1.2rem' } })), h("ir-property-switcher", { key: 'd658393a6d4e9a596fa72b998da486fadd1c4ccf', ticket: this.ticket })), h("div", { key: '095fa047a6212f852883f297857a814afc62be37', class: "app-header__center" }, h("ir-pms-search", { key: '21f1bde9cad3f7b541fd3f9fd2366dc33c8ca9b2', "onCombobox-select": e => {
                console.log(e.detail);
            }, ticket: this.ticket, propertyid: this.propertyid, language: this.language, class: "header-search" })), h("div", { key: 'b6f884f731f0f388a2b08a27c21bca6318fa215e', class: "app-header__right" }, h("ir-booking-new-form", { key: '25543d653f76b095810af3e48e4028ee3db6ee6e', dir: "rtl", language: "ar", ticket: this.ticket, "prop:propertyid": this.propertyid }, h("ir-custom-button", { key: 'b5fccb8117b17edcf51493c92c53b6c5874767d9', slot: "trigger", id: "add-booking-btn", size: "s", appearance: "plain", variant: "brand" }, h("wa-icon", { key: 'c746dbf0523af9ebdcc74ee97d245108f1c5293f', name: "circle-plus", style: { fontSize: '1.2rem' } }))), h("wa-tooltip", { key: '76a77daebfe684f4ce8be4d00fb464db60877f07', for: "add-booking-btn" }, t('Lcz_NewBooking', { fallback: 'New booking' })), h("ir-custom-button", { key: '83f261f2128596865167ff4ca40a19f57686aa01', id: "calendar-btn", href: "/frontdesk.aspx", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: '3b6badd5ce013fd7b65c08b14a1f2f85be636e65', name: "calendar", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: 'ddf422aab1e109e884cd00eff5486f57b0a15034', for: "calendar-btn" }, t('Lcz_Calendar', { fallback: 'Calendar' })), h("ir-custom-button", { key: '8d75492d32ad9e6308713e57896fca60aa03b888', href: "/acbookinglist.aspx", id: "rooms-btn", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: 'c078727a7c31c3a13dd57528eea6aa7d70b12fa4', name: "bed", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: 'e87978f3514430ebb822589305bbd921a98f6eb5', for: "rooms-btn" }, t('Lcz_Bookings', { fallback: 'Bookings' })), h("ir-custom-button", { key: 'cdb3069e1559bb03d4d4e70babcfdf4881a4c708', id: "departures-btn", href: "AcDepartures.aspx", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: 'f27049e15f5fe5ede07cec170c1facdbee4f2b79', name: "plane-departure", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: 'ea1b83faebea8a0e971aa64e16892a9da1f1ab56', for: "departures-btn" }, t('Lcz_CheckOuts', { fallback: 'Check-outs' })), h("ir-custom-button", { key: '9f653965e6d9616763b5be9da0df5498791fdcd1', href: "/AcArrivals.aspx", id: "arrivals-btn", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: '43c01e178d385c7206412825c1ba343ac2b258fa', name: "plane-arrival", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: '4d55d5d203d745d0207ce3762cb7640f1e319adf', for: "arrivals-btn" }, t('Lcz_CheckIns', { fallback: 'Check-ins' })), h("ir-notifications", { key: 'e4ec29e1aa965206d2354aee20d67415e4f1f2e9', propertyid: this.propertyid, ticket: this.ticket }), h("wa-dropdown", { key: '0d7f549ce61ad9bc38218f5c04eb6baf7f8171d9' }, h("wa-avatar", { key: 'ebd16355583c43fc91ec98f2cf0adfc24d626eed', slot: "trigger", style: { '--size': '2rem', 'marginInlineStart': '0.5rem' } }), h("wa-dropdown-item", { key: '01f472790d6e3d6e0fb1657ee566c1806d6cd672' }, h("wa-icon", { key: '709225185d4bb906e5583de0cb10b1fb714e72cc', slot: "icon", name: "globe" }), t('Lcz_ViewYourWebsite', { fallback: 'View Your Website' })), h("wa-dropdown-item", { key: 'd5ca8d7b0333058a00170f50403b413343f14d16' }, h("wa-icon", { key: '2cabbcefc79ae61a79197fda3b1e0d1cf3e2ba0e', slot: "icon", name: "arrow-up-right-from-square" }), "bookingmystay.com/A35"), h("wa-dropdown-item", { key: '908c2a85c511e1013208fb56e96663a9006040bd', disabled: true }, h("wa-icon", { key: 'a5ee31c1652789b9dcd6e27a6318cefedaa1b6a7', slot: "icon", name: "hashtag" }), "Property ID: 42"), h("wa-divider", { key: '3dd6945ec22ae82a535f40d0f38b828775e09557' }), h("wa-dropdown-item", { key: 'bf1955872cd3dc2ef485871bff4dc44e58528702' }, h("wa-icon", { key: '1b88bdf97ddbfd5b69445af103ef1ed8c93c57f8', slot: "icon", name: "users" }), t('Lcz_ExtranetUsers', { fallback: 'Extranet Users' })), h("wa-dropdown-item", { key: '7ce6b87b64b1e66310d46f8ee86faaf8abc8bbf1' }, h("wa-icon", { key: 'd0325664a4aae4915aa786828ff3c07725987605', slot: "icon", name: "lock" }), t('Lcz_ChangePassword', { fallback: 'Change Password' })), h("wa-divider", { key: '7aa0c04553d57975164ab37046f9e66c84f24d9f' }), h("wa-dropdown-item", { key: 'c4a13e782a484a80db7a469673362fedfb8cf3f8' }, h("wa-icon", { key: 'c2c80e3e4f4c73630c2ba6a3379e27e385dd9556', slot: "icon", name: "wallet" }), t('Lcz_Billing', { fallback: 'Billing' })), h("wa-divider", { key: '28e8c35197d44a74b4c5bca4cb80f55a21ba920e' }), h("wa-dropdown-item", { key: '7d57569e45efd470abbf393ba19d1a9aead6b1ff', variant: "danger" }, h("wa-icon", { key: '4c76f4057a0a602156c2e8913009e223000927d1', slot: "icon", name: "power-off" }), t('Lcz_Logout', { fallback: 'Logout' }))))), h("ir-menu-drawer", { key: 'f89a74c0b5c04ba81348a65139dc576adee3b6ea', dir: "rtl", ref: el => (this.menuDrawerRef = el) }, h("div", { key: '200223718f1e58a6cfff6e58129218b3f3786450', slot: "label" }, h("img", { key: '29170384f10aea5e881f6ef77f5c2d99c5d57801', style: { height: '24px' }, src: "\thttps://x.igloorooms.com/app-assets/images/logo/logo-dark.png", alt: "" })), h("ir-menu", { key: 'b9ea14c95827ca8024e0252511b33f1637ed5ef7', dir: "rtl" }, h("ir-property-switcher", { key: '2e60418e003532045bd7004bae666e62e6883ea3', ticket: this.ticket }), h("ir-menu-item", { key: 'f15125d30d8a3d3c8f1fe6f469c0c12fc47146b4', slot: "summary" }, t('Lcz_Property', { fallback: 'Property' })), h("ir-menu-item", { key: '4e1ded8b27397e8e64b6b729f9192eece9124c6f', href: "acdashboard.aspx" }, t('Lcz_Dashboard', { fallback: 'Dashboard' })), h("ir-menu-item", { key: '6227e513213de4d3e71136f9a39c3ea438be1863', href: "frontdesk.aspx" }, t('Lcz_Frontdesk', { fallback: 'Frontdesk' })), h("ir-menu-item", { key: '75bffd915708250783dbd84ed2e26ae698820540', href: "acratesallotment.aspx" }, t('Lcz_Inventory', { fallback: 'Inventory' })), h("ir-menu-item", { key: '71d381b75d69f241b70995be418a0b41388e5a0c', href: "frontdesk.aspx" }, t('Lcz_Frontdesk', { fallback: 'Frontdesk' })), h("wa-divider", { key: '884ce3c6976a0c24784ffb840d06c2acd60c275f' }), h("p", { key: '7a9bc90debe5ecae9bcef97216a53873a9ef32ca', style: { margin: '0', marginBottom: '0.5rem' } }, t('Lcz_Property', { fallback: 'Property' })), h("ir-menu-item", { key: '8d7e5b9e1338ea0ec77bd03bb1e5e83b582f5355', slot: "summary" }, t('Lcz_Property', { fallback: 'Property' })), h("ir-menu-item", { key: '29ca611ae0158a4422e31d46ea5c311b94448adf', href: "acdashboard.aspx" }, t('Lcz_Dashboard', { fallback: 'Dashboard' })), h("ir-menu-item", { key: 'cb5f0c7ed35f9ae75c6fed7a10846b20e8aaed7d', href: "frontdesk.aspx" }, t('Lcz_Frontdesk', { fallback: 'Frontdesk' })), h("ir-menu-item", { key: '302db3a78c8c335b8dc71023ddc5cab433b70f54', href: "acratesallotment.aspx" }, t('Lcz_Inventory', { fallback: 'Inventory' })), h("ir-menu-group", { key: '3111a0f085964cfbdf9e3691257e85e5723f8944', groupName: "sub-property" }, h("ir-menu-item", { key: 'f953aea2ba542a2bfa538ba4bc9b7221ce9c1896', slot: "summary" }, t('Lcz_Marketing', { fallback: 'Marketing' })), h("ir-menu-item", { key: 'e0263782fcc81757fba3368be14681b73965ff84', href: "acpromodiscounts.aspx" }, t('Lcz_Discounts', { fallback: 'Discounts' })), h("ir-menu-item", { key: 'c1aada61f8c7e391d1f6f17afd2b65244a0a3a98', href: "acautomatedemails.aspx" }, t('Lcz_AutomatedEmails', { fallback: 'Automated Emails' }))), h("ir-menu-group", { key: 'f5dcf8e7f3100433ed460c9045fbcc4200523cff', groupName: "sub-property" }, h("ir-menu-item", { key: '5d4890c4ce8a87b4d31db0d6f33fd24748e8bdd5', slot: "summary" }, t('Lcz_Bookings', { fallback: 'Bookings' })), h("ir-menu-item", { key: '3245e11bfe1b8aab8428072d3014d23b6e1e17ef', href: "/acbookinglist.aspx" }, t('Lcz_BookingsList', { fallback: 'Bookings List' })), h("ir-menu-item", { key: 'ac6d456bf3fd0f982a0f66911f424198e8c69163', href: "/AcArrivals.aspx" }, t('Lcz_CheckIns', { fallback: 'Check-ins' })), h("ir-menu-item", { key: 'a7906ed9e7de4a0fdcd4c2021f78ad94ed671b19', href: "/AcDepartures.aspx" }, t('Lcz_CheckOuts', { fallback: 'Check-outs' }))), h("ir-menu-group", { key: 'dd13d3a72d0f1b25fdc8236c4e16c75333e74672', groupName: "sub-property" }, h("ir-menu-item", { key: '9f6febe2752ae37cd77336009920f1fc0e2e13bb', slot: "summary" }, t('Lcz_Settings', { fallback: 'Settings' })), h("ir-menu-item", { key: 'c3f4d73c971de42382315b326d541f7dd03d0062', href: "acgeneral.aspx" }, t('Lcz_GeneralInfo', { fallback: 'General Info' })), h("ir-menu-item", { key: '8655a0f38d3c7c75bd5755ce9bdfc630c49366b3', href: "acamenities.aspx", badge: "    \u062C\u062F\u064A\u062F" }, "\u0627\u0644\u0645\u0631\u0627\u0641\u0642 \u0648\u0627\u0644\u062E\u062F\u0645\u0627\u062A"), h("ir-menu-item", { key: 'b949cc757c5e473f498aaa7dc2ba0566af9fd522', href: "acdescriptions.aspx" }, t('Lcz_Descriptions', { fallback: 'Descriptions' })), h("ir-menu-item", { key: '4262acf21c5ea0b72866d43475747d60ecfa0f31', href: "acconcan.aspx" }, t('Lcz_Policies', { fallback: 'Policies' })), h("ir-menu-item", { key: 'fd1f96eeececa73b62c0e43dfcd418fe2bdd0a77', href: "accommtax.aspx" }, t('Lcz_MoneyMatters', { fallback: 'Money Matters' })), h("ir-menu-item", { key: 'ea90cb8f388f18bdd3d62625d5917288b1df54e4', href: "acroomcategories.aspx" }, t('Lcz_RoomsAndRatePlans', { fallback: 'Rooms & Rate Plans' })), h("ir-menu-item", { key: 'f3a3320be76454b21996ccacf0ea1d4b53cfe268', href: "ACHousekeeping.aspx" }, t('Lcz_HouseKeepingAndCheckInSetup', { fallback: 'Housekeeping & Check-In Setup' })), h("ir-menu-item", { key: 'dc90437457de624f0a7d6a128d5d09d4bc1a9e41', href: "actravelagents.aspx" }, t('Lcz_AgentsAndGroups', { fallback: 'Agents and Groups' })), h("ir-menu-item", { key: 'c6a077ac21dfd2903c842998e7646b3f90e95ac8', href: "acimagegallery.aspx" }, t('Lcz_ImageGallery', { fallback: 'Image Gallery' })), h("ir-menu-item", { key: '5a99ab165a3e24a4f876b071561e5a5bdb040d3f', href: "acpickups.aspx" }, t('Lcz_PickupServices', { fallback: 'Pickup Services' })), h("ir-menu-item", { key: 'fe272384058514d5b7a6066350138571336f8065', href: "acintegrations.aspx" }, t('Lcz_Integrations', { fallback: 'Integrations' })), h("ir-menu-item", { key: 'faac3f94b80083d47fba99c06aea83e02290e52b', href: "acthemingwebsite.aspx" }, t('Lcz_ISpace', { fallback: 'iSPACE' })), h("ir-menu-item", { key: 'e8b0a937ee5b12dd15910caa3a1155722dad2ee9', href: "acigloochannel.aspx" }, t('Lcz_IChannel', { fallback: 'iCHANNEL' })), h("ir-menu-item", { key: '33e012b745d2adbcbcb11ed09c8091cef34c9c7b', href: "iSwitch.aspx" }, t('Lcz_ISwitch', { fallback: 'iSWITCH' }))), h("ir-menu-group", { key: '902979d867159235d4f00fc09a52a2e432bf7351', groupName: "sub-property" }, h("ir-menu-item", { key: '10db35c563226a1372f03793bf316c56eef46895', slot: "summary" }, t('Lcz_Reports', { fallback: 'Reports' })), h("ir-menu-item", { key: 'e92a60bfce641c8160528a1de8ecfea91635b692', href: "ACHousekeepingTasks.aspx" }, t('Lcz_HousekeepingTasks', { fallback: 'Housekeeping Tasks' })), h("ir-menu-item", { key: '3254e7aee96b0b61997484647b9bef495a533f06', href: "acmemberlist.aspx" }, t('Lcz_Guests', { fallback: 'Guests' })), h("ir-menu-item", { key: '25d5e8a0ac4c3e4da7be20136982edef64ac55b4', href: "acsalesstatistics.aspx" }, t('Lcz_SalesStatistics', { fallback: 'Sales Statistics' })), h("ir-menu-item", { key: '10e01c20771e5ae489fe6633b5ec51745a2235fc', href: "acsalesbychannel.aspx" }, t('Lcz_SalesByChannel', { fallback: 'Sales by Channel' })), h("ir-menu-item", { key: 'b7d28b0e9d1796173ea6fa11eeed698608060a2c', href: "acsalesbycountry.aspx" }, t('Lcz_SalesByCountry', { fallback: 'Sales by Country' })), h("ir-menu-item", { key: '084dfc920bd661f0dbffc6b6fcc32e7cd3f36022', href: "ACDailyOccupancy.aspx" }, t('Lcz_DailyOccupancy', { fallback: 'Daily Occupancy' })), h("ir-menu-item", { key: '8dba8c0c3be43c25cff1d064f78960bafaab3345', href: "acaccountingreport.aspx" }, t('Lcz_AccountingReport', { fallback: 'Accounting Report' })), h("ir-menu-item", { key: '119af3c8d875fcc2408e147e5f0def4e6f771b68', href: "/", selected: true, id: "hello" }, "Hello"))), h("div", { key: '09be4ef3c3bfa9e1bd2c632915f2405b695a39a2', class: "menu-footer", slot: "footer", style: { textAlign: 'start' } }, h("h4", { key: 'b7022e5ed99fa9c74138c35e7ebc0b6cc3f29b17' }, "A35"), h("span", { key: 'a7b880eed1776e3118bcda90aeaf9578a103c42f', style: { fontSize: '0.875rem' } }, "lorem@noemail.com"))), h("div", { key: '69dc33a1c582c4e6a0059fc79ab3587ae8055802' }, h("ir-translatable-textarea", { key: 'aad550b633201db1143e27478b3b091869c89d52' }), h("ir-pms-payment-due-alert", { key: 'f529b9629a267a190ff796bb5f15a444e8165431', propertyid: this.propertyid ? Number(this.propertyid) : null, ticket: this.ticket }), h("div", { key: '7003a569d6a5a514a811601ef5f0fdb433e83f40', style: { height: '200vh', padding: '1rem', background: 'white' } }, h("div", { key: 'b69ab32a85dbc8b547bd1af4a29b4612620c856d', class: 'd-flex' }, h("ir-input", { key: '775e15f49f33525c2ef92b40821004afc3119663', label: "Hello world", size: "s" }), h("ir-text-editor", { key: 'b87ad1a3129aa76f458c0e28506dafa0685c1f52', size: "s", hint: "lola", label: "Hello world" })), h("ir-text-editor", { key: '2b404dcaec9095485d7346a134c9abff17f2a1f0', size: 'm', toolbarConfig: {
                undo: true,
                redo: true,
                color: true,
                align: true,
                background: true,
                link: true,
                list: ['bullet', 'ordered'],
            }, onTextChange: e => console.log(e.detail), appearance: 'filled', label: "Hello world" }), h("ir-text-editor", { key: 'b36d0846768664081d43121fdbbffe97eccf682c', size: "xl", appearance: 'filled-outlined', label: "Hello world" })), h("ir-input", { key: '9ecf442876bc259b7556a107a8bf732e2652dfe9', mask: "price" }))));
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
