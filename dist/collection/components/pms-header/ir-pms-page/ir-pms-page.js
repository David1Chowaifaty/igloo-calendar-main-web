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
        return (h("div", { key: 'a54d62dba819c865d7239fa6bb0f79072ddb732b' }, h("ir-interceptor", { key: 'bda50d59e1440cce61fea292176049279e3bf81c' }), h("ir-toast", { key: '7fac93d035800ab3161474a4d587a79101007b2b' }), h("header", { key: '629c8a9c453da55c4e6167a89fe146cdc3d8144e', class: "app-header", dir: "rtl" }, h("div", { key: '38daae5eb5d4177da4344c60f762b3ae65c66e0c', class: "app-header__left" }, h("ir-custom-button", { key: 'c5f4714734147937bb283f9980bc00a92e200426', onClickHandler: () => this.menuDrawerRef.openDrawer(), size: "s", appearance: "plain", variant: "neutral", class: "header-action" }, h("wa-icon", { key: '846bf89f5f945a4fc9f7dc0189b6ed9f1a14263c', name: "bars", style: { fontSize: '1.2rem' } })), h("ir-property-switcher", { key: 'b0fc0efa7a31ce7441b951cd3142b0b81871baf1', ticket: this.ticket })), h("div", { key: '911149c0819a3d73535c76029e77add35b1a0e65', class: "app-header__center" }, h("ir-pms-search", { key: '353a5d7279fb3a8092412140b2a6fd8d32603164', "onCombobox-select": e => {
                console.log(e.detail);
            }, ticket: this.ticket, propertyid: this.propertyid, language: this.language, class: "header-search" })), h("div", { key: '30a82c28e1d2ff5d48d4741735df217c7570c965', class: "app-header__right" }, h("ir-booking-new-form", { key: '323e43fae2677bbf265ed52b8fe8f49df081bac3', dir: "rtl", language: "ar", ticket: this.ticket, "prop:propertyid": this.propertyid }, h("ir-custom-button", { key: 'd373ed64438264e8073bf04b285e5e6092d48cf2', slot: "trigger", id: "add-booking-btn", size: "s", appearance: "plain", variant: "brand" }, h("wa-icon", { key: 'd98aa5401194115f0ef56a11dc5c833f9393e34c', name: "circle-plus", style: { fontSize: '1.2rem' } }))), h("wa-tooltip", { key: 'a3d1e1d6f256c45050df4d24ebd738f37e718377', for: "add-booking-btn" }, t('Lcz_NewBooking', { fallback: 'New booking' })), h("ir-custom-button", { key: 'c823f7896f067c21613a82ec37a96a084e64f399', id: "calendar-btn", href: "/frontdesk.aspx", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: 'ee2b404d11ecd00d959c6e8ca566c40d8b9d4a28', name: "calendar", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: '90b47600cca7430e75c8b45678d1bfc987aa1b46', for: "calendar-btn" }, t('Lcz_Calendar', { fallback: 'Calendar' })), h("ir-custom-button", { key: '52df1c9f14f6aba6fe6c0e543c18ff63e5d01496', href: "/acbookinglist.aspx", id: "rooms-btn", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: '8ea8258b3013fd0cb4b22374d953c31beaef2276', name: "bed", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: '19a9c6adb513535e5d67d90759a59d587cbc6030', for: "rooms-btn" }, t('Lcz_Bookings', { fallback: 'Bookings' })), h("ir-custom-button", { key: 'a4fc1b5413a27d12d31c1cf9a2840249e4559aa5', id: "departures-btn", href: "AcDepartures.aspx", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: 'ee7d1b9a120610e51a725a4bf6f6a15ebe6c6e52', name: "plane-departure", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: 'c88aadc6a9976390e3bc2c96ba40db73257f2825', for: "departures-btn" }, t('Lcz_CheckOuts', { fallback: 'Check-outs' })), h("ir-custom-button", { key: '2fbe0db08e581c116dff2599b2cc5cdc353d7fe9', href: "/AcArrivals.aspx", id: "arrivals-btn", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: 'd588b77bece370fac42aca017021c8f144290eff', name: "plane-arrival", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: '2727bad5ccdfd7d954058c25f4c2a13d3d8598e5', for: "arrivals-btn" }, t('Lcz_CheckIns', { fallback: 'Check-ins' })), h("ir-notifications", { key: '9dcc3055fe9689a373a72be2b0bff6c248bedaf1', propertyid: this.propertyid, ticket: this.ticket }), h("wa-dropdown", { key: '7aa59ed58b5ea596e4a77f81d280be899d5c6585' }, h("wa-avatar", { key: '33199498a7666c28bb230c11677550ec0eed9bb8', slot: "trigger", style: { '--size': '2rem', 'marginInlineStart': '0.5rem' } }), h("wa-dropdown-item", { key: '91cfdaec6dccca8723f4129bf5583e5136d70b81' }, h("wa-icon", { key: 'ac81defc2ee3111dc48710a470c772fdff797bbd', slot: "icon", name: "globe" }), t('Lcz_ViewYourWebsite', { fallback: 'View Your Website' })), h("wa-dropdown-item", { key: '3cf39fb89f96f863953bf3d2dd855f24cca2b560' }, h("wa-icon", { key: 'afd183dde43d5d69a1a5b450251245cb8a27f854', slot: "icon", name: "arrow-up-right-from-square" }), "bookingmystay.com/A35"), h("wa-dropdown-item", { key: '29a533a5e3a4907173699fe91a0ec8c559e59348', disabled: true }, h("wa-icon", { key: 'bf5bf283277dbbcf314366dbcfd54fb1f7ecf2fb', slot: "icon", name: "hashtag" }), "Property ID: 42"), h("wa-divider", { key: 'd8194ea687d9f20a6315df883c00b2fb4cdd13af' }), h("wa-dropdown-item", { key: 'a9e8867cb1acab7fd013071a2cb2983498b9e17f' }, h("wa-icon", { key: 'a88a5eb7df5d2796afc72cc84f483093a12dba1a', slot: "icon", name: "users" }), t('Lcz_ExtranetUsers', { fallback: 'Extranet Users' })), h("wa-dropdown-item", { key: 'c5f8f14605d1cfda3514ec01631da680ba4e1f5f' }, h("wa-icon", { key: '9cea62a00ec5d97aa3f82c051fecff9fd036a5e0', slot: "icon", name: "lock" }), t('Lcz_ChangePassword', { fallback: 'Change Password' })), h("wa-divider", { key: '73bc6ada7d438b50acb6e103113b1109c01da9af' }), h("wa-dropdown-item", { key: 'a187d97ac72c50314791e2c1fd41a30531d4e4ab' }, h("wa-icon", { key: 'b8962c605825f846fa6e972f1270aec35c10c646', slot: "icon", name: "wallet" }), t('Lcz_Billing', { fallback: 'Billing' })), h("wa-divider", { key: 'cc5b7b330aad3461ecf53cb3fc35b16ce8ad36c6' }), h("wa-dropdown-item", { key: '65f8bd8aa05d8b7780dccf91b2de83ef1d62fee2', variant: "danger" }, h("wa-icon", { key: 'b6aff596ffac131e4638f41f9d36abaac9f3bc34', slot: "icon", name: "power-off" }), t('Lcz_Logout', { fallback: 'Logout' }))))), h("ir-menu-drawer", { key: 'bf2cbdc6251c4397f1f924504fdb6593a5f62fe9', dir: "rtl", ref: el => (this.menuDrawerRef = el) }, h("div", { key: '80aaa836d70ec3f9fcf4c45a087da5aa11db54ba', slot: "label" }, h("img", { key: '5bbac78a83bf025e60afb631cd928b34790762f2', style: { height: '24px' }, src: "\thttps://x.igloorooms.com/app-assets/images/logo/logo-dark.png", alt: "" })), h("ir-menu", { key: 'f3fc4945c6feb6226692dae4e15be0ae04effa97', dir: "rtl" }, h("ir-property-switcher", { key: '3e6954c7d2b965ca387e19b51d7c1241be30a437', ticket: this.ticket }), h("ir-menu-item", { key: '4963e9b0dab17bffb11af1bcd79f33d745227b65', slot: "summary" }, t('Lcz_Property', { fallback: 'Property' })), h("ir-menu-item", { key: 'f42ec6b03e908ac0ccd1064047870708a7cfafc4', href: "acdashboard.aspx" }, t('Lcz_Dashboard', { fallback: 'Dashboard' })), h("ir-menu-item", { key: '262b7e6d016b07f73953288350c010fc5b4fb599', href: "frontdesk.aspx" }, t('Lcz_Frontdesk', { fallback: 'Frontdesk' })), h("ir-menu-item", { key: 'c82436a52c2359e135052d303f1c052ddf114995', href: "acratesallotment.aspx" }, t('Lcz_Inventory', { fallback: 'Inventory' })), h("ir-menu-item", { key: '43c961d23aeca60ff9c6766fd12f015fb40c399f', href: "frontdesk.aspx" }, t('Lcz_Frontdesk', { fallback: 'Frontdesk' })), h("wa-divider", { key: '7b2b9ed7cbfc9cf37695c9058a11a824622a4dd9' }), h("p", { key: 'ae13eaa0daec63e55fc745bb53b38f964e7a9243', style: { margin: '0', marginBottom: '0.5rem' } }, t('Lcz_Property', { fallback: 'Property' })), h("ir-menu-item", { key: 'debc03758f1b16480dac64b8db104e84cf2a1b51', slot: "summary" }, t('Lcz_Property', { fallback: 'Property' })), h("ir-menu-item", { key: '810dfa9e7ccbff56b494b28160a7d0729e04153c', href: "acdashboard.aspx" }, t('Lcz_Dashboard', { fallback: 'Dashboard' })), h("ir-menu-item", { key: '48538649570f5a4a602d435927e5666f8a114cb8', href: "frontdesk.aspx" }, t('Lcz_Frontdesk', { fallback: 'Frontdesk' })), h("ir-menu-item", { key: '8f4898c6d816b37dbf4c0af62a5ad1aa4eb577b3', href: "acratesallotment.aspx" }, t('Lcz_Inventory', { fallback: 'Inventory' })), h("ir-menu-group", { key: '7f4499ec7d19ee86df787ce00d67ab0383c5f305', groupName: "sub-property" }, h("ir-menu-item", { key: '7b0ed3d9b4b9dc69aac92c12e8ce43a3d4d7ecb2', slot: "summary" }, t('Lcz_Marketing', { fallback: 'Marketing' })), h("ir-menu-item", { key: 'ca28ba4a924fcdc79db991719619180870ad867e', href: "acpromodiscounts.aspx" }, t('Lcz_Discounts', { fallback: 'Discounts' })), h("ir-menu-item", { key: '9bb18f538ab261f5a18cce4c9307a6f2c86d64ef', href: "acautomatedemails.aspx" }, t('Lcz_AutomatedEmails', { fallback: 'Automated Emails' }))), h("ir-menu-group", { key: '46f8d6d5010147a02ef2ac17e1d52417e023fbfa', groupName: "sub-property" }, h("ir-menu-item", { key: 'c3dee7fbd96cf6cdf99936ca97a50a846c19f4f4', slot: "summary" }, t('Lcz_Bookings', { fallback: 'Bookings' })), h("ir-menu-item", { key: '63086ed4b3971c6d0f82306823a58f25f2b5b760', href: "/acbookinglist.aspx" }, t('Lcz_BookingsList', { fallback: 'Bookings List' })), h("ir-menu-item", { key: '13a111d02f85a64c4a58eb118ee7222c185831b4', href: "/AcArrivals.aspx" }, t('Lcz_CheckIns', { fallback: 'Check-ins' })), h("ir-menu-item", { key: 'e16775d69c7a775c2045289d5205e23582a422e5', href: "/AcDepartures.aspx" }, t('Lcz_CheckOuts', { fallback: 'Check-outs' }))), h("ir-menu-group", { key: 'a8e1faa8395fee2e8f3026cb9d2e0659abce7290', groupName: "sub-property" }, h("ir-menu-item", { key: '0135a980daa0484cbf293e4c18bb06858a4c848e', slot: "summary" }, t('Lcz_Settings', { fallback: 'Settings' })), h("ir-menu-item", { key: '14894ad1b3c03b3001e6ce5ec553f3bba2b668e9', href: "acgeneral.aspx" }, t('Lcz_GeneralInfo', { fallback: 'General Info' })), h("ir-menu-item", { key: '830f321080191a458017ba655036f84dc365cb65', href: "acamenities.aspx", badge: "    \u062C\u062F\u064A\u062F" }, "\u0627\u0644\u0645\u0631\u0627\u0641\u0642 \u0648\u0627\u0644\u062E\u062F\u0645\u0627\u062A"), h("ir-menu-item", { key: 'c92a56ca5cd5ade504fd1031a1fa711c77f24c83', href: "acdescriptions.aspx" }, t('Lcz_Descriptions', { fallback: 'Descriptions' })), h("ir-menu-item", { key: 'ab36ee6354c23ba6d60186e3830a1c0afd16b05f', href: "acconcan.aspx" }, t('Lcz_Policies', { fallback: 'Policies' })), h("ir-menu-item", { key: '33d835f974c07d80d06ec2872be794a9d7cb376a', href: "accommtax.aspx" }, t('Lcz_MoneyMatters', { fallback: 'Money Matters' })), h("ir-menu-item", { key: '3404f6d2f99e987bc309f3c9081bcb73f4406552', href: "acroomcategories.aspx" }, t('Lcz_RoomsAndRatePlans', { fallback: 'Rooms & Rate Plans' })), h("ir-menu-item", { key: 'b8aeafa1688eb3dc42a920ae6d5d617c832d2a28', href: "ACHousekeeping.aspx" }, t('Lcz_HouseKeepingAndCheckInSetup', { fallback: 'Housekeeping & Check-In Setup' })), h("ir-menu-item", { key: 'f9a8ada0803a9963b51d24d59c1ad6d83edea774', href: "actravelagents.aspx" }, t('Lcz_AgentsAndGroups', { fallback: 'Agents and Groups' })), h("ir-menu-item", { key: 'b09e26c8b0712b9bfc0efd26c73dc1531d192f14', href: "acimagegallery.aspx" }, t('Lcz_ImageGallery', { fallback: 'Image Gallery' })), h("ir-menu-item", { key: '59e5ea2b41f1c7e6d3db928d8f0c061f9af2bd12', href: "acpickups.aspx" }, t('Lcz_PickupServices', { fallback: 'Pickup Services' })), h("ir-menu-item", { key: 'e51687ffaa4cf4fd7c90a4d51a63ec21d42fe924', href: "acintegrations.aspx" }, t('Lcz_Integrations', { fallback: 'Integrations' })), h("ir-menu-item", { key: '3b1140a03258e09bd48874c77d8a8249cb4ec75b', href: "acthemingwebsite.aspx" }, t('Lcz_ISpace', { fallback: 'iSPACE' })), h("ir-menu-item", { key: 'acda65e8a46f736808d094d5632119fd4dab3107', href: "acigloochannel.aspx" }, t('Lcz_IChannel', { fallback: 'iCHANNEL' })), h("ir-menu-item", { key: '7a70b0be42ed74b11599c6e8ddf225246e304297', href: "iSwitch.aspx" }, t('Lcz_ISwitch', { fallback: 'iSWITCH' }))), h("ir-menu-group", { key: '7bc8275f0dde4c5a8bae6995edf18da187371989', groupName: "sub-property" }, h("ir-menu-item", { key: '56d176f6c267e0b12e6fffbeea12f9fd211cf686', slot: "summary" }, t('Lcz_Reports', { fallback: 'Reports' })), h("ir-menu-item", { key: 'd76462937ed88f21da2fc413f3d520446d8aaee0', href: "ACHousekeepingTasks.aspx" }, t('Lcz_HousekeepingTasks', { fallback: 'Housekeeping Tasks' })), h("ir-menu-item", { key: '323d840d154552b7a9c3a25e8c35536e97a11d59', href: "acmemberlist.aspx" }, t('Lcz_Guests', { fallback: 'Guests' })), h("ir-menu-item", { key: 'e0a46016db6b06c886643371f14cda9f4d4c303e', href: "acsalesstatistics.aspx" }, t('Lcz_SalesStatistics', { fallback: 'Sales Statistics' })), h("ir-menu-item", { key: 'c6b267a27825d317dda9c911d58652c7670b4701', href: "acsalesbychannel.aspx" }, t('Lcz_SalesByChannel', { fallback: 'Sales by Channel' })), h("ir-menu-item", { key: 'bbfb592ae308765434dfc45edc0cd0540db7fbe2', href: "acsalesbycountry.aspx" }, t('Lcz_SalesByCountry', { fallback: 'Sales by Country' })), h("ir-menu-item", { key: 'b1224c6ea65e42011b710cfae2634c539714aa63', href: "ACDailyOccupancy.aspx" }, t('Lcz_DailyOccupancy', { fallback: 'Daily Occupancy' })), h("ir-menu-item", { key: 'e70b7c1ccd0465adbb11aba51b6dbf89e806f056', href: "acaccountingreport.aspx" }, t('Lcz_AccountingReport', { fallback: 'Accounting Report' })), h("ir-menu-item", { key: '2f2f075c53a50b9f0e944036f6196b61190985c2', href: "/", selected: true, id: "hello" }, "Hello"))), h("div", { key: '72bb28598cbbd269edea6d453d2323c4740aa0ff', class: "menu-footer", slot: "footer", style: { textAlign: 'start' } }, h("h4", { key: '4ab5e39a41e499446ee5df2bc8357515fbd87a6e' }, "A35"), h("span", { key: '79d4ac16173415a607730848faf1bb0a977b5b7e', style: { fontSize: '0.875rem' } }, "lorem@noemail.com"))), h("div", { key: '3a69602f400b092eb6f6629e529c1f57a1563215' }, h("ir-translatable-textarea", { key: '8d04fc007bdaeb1402086d0e5ae3a9b66b3792e9' }), h("ir-pms-payment-due-alert", { key: '9b96878abee6612fb099de6d46e8b6334c4f0a15', propertyid: this.propertyid ? Number(this.propertyid) : null, ticket: this.ticket }), h("div", { key: '44257808f1f02ce13f9c7ec792e8d1e3da24e936', style: { height: '200vh', padding: '1rem', background: 'white' } }, h("div", { key: '86c2c9a89603ef7618041fb32f3d1d598c9dc90f', class: 'd-flex' }, h("ir-input", { key: '03c1e54ae181139fe3b721bf5ac3f86207fb6b91', label: "Hello world", size: "s" }), h("ir-text-editor", { key: '0d4a421039d30f98b513f71738c2ea7f17614dc1', size: "s", hint: "lola", label: "Hello world" })), h("ir-text-editor", { key: 'c6837c93bae6dd8efde75de2bf28be0cbaf551e5', size: 'm', toolbarConfig: {
                undo: true,
                redo: true,
                color: true,
                align: true,
                background: true,
                link: true,
                list: ['bullet', 'ordered'],
            }, onTextChange: e => console.log(e.detail), appearance: 'filled', label: "Hello world" }), h("ir-text-editor", { key: '58ac4189ebf64fc6b8f00a26f4545cf176e1c1ef', size: "xl", appearance: 'filled-outlined', label: "Hello world" })), h("ir-input", { key: '69c1bacea44fa221a4539dfabccc7fea46bf7f07', mask: "price" }))));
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
