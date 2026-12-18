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
        return (h("div", { key: 'e35cf90612a871baf3bec910ae7b14105ddeea4d' }, h("ir-interceptor", { key: '89566f7d181f844f2162c3fe6340fb6a6a525458' }), h("ir-toast", { key: 'd4ae9b6a139c06131d60571a8efc1378d250ef91' }), h("header", { key: '3928c2897a28d45ad98912b614586bcba7e40f95', class: "app-header", dir: "rtl" }, h("div", { key: '0e0633e97b901db3b7d030af5e8f9d1f1fab72a6', class: "app-header__left" }, h("ir-custom-button", { key: '30e7e948b205cd2048c2313f8ffa32684f01c061', onClickHandler: () => this.menuDrawerRef.openDrawer(), size: "s", appearance: "plain", variant: "neutral", class: "header-action" }, h("wa-icon", { key: '1b0413ac7c9327e306a8200c7d7f5be620781f2f', name: "bars", style: { fontSize: '1.2rem' } })), h("ir-property-switcher", { key: '2c4985c51290a84188480d825c12d9cc67916b29', ticket: this.ticket })), h("div", { key: '664eb51052cdf3873331d541984fadd3aed80203', class: "app-header__center" }, h("ir-pms-search", { key: '4c632b1186d7cc1c25b61fa166d346a5ad5d2bfb', "onCombobox-select": e => {
                console.log(e.detail);
            }, ticket: this.ticket, propertyid: this.propertyid, language: this.language, class: "header-search" })), h("div", { key: 'cbd2d9487e71e12acd4f4ef4a9f2639a34cbbfd0', class: "app-header__right" }, h("ir-booking-new-form", { key: '7ed9fe698261f16bf87d15a8811f0b7347b70734', dir: "rtl", language: "ar", ticket: this.ticket, "prop:propertyid": this.propertyid }, h("ir-custom-button", { key: '01ce86d91bd5f3bcbbc97f63dd85033e944f93f8', slot: "trigger", id: "add-booking-btn", size: "s", appearance: "plain", variant: "brand" }, h("wa-icon", { key: '9edab28af3fe76e17e61ce97ca3096586c78cd67', name: "circle-plus", style: { fontSize: '1.2rem' } }))), h("wa-tooltip", { key: '6ff51ace0b702997582c0b38550e8f94d6b27965', for: "add-booking-btn" }, t('Lcz_NewBooking', { fallback: 'New booking' })), h("ir-custom-button", { key: '479aa0de35a003695dcbfeb55d1c85d66617de1f', id: "calendar-btn", href: "/frontdesk.aspx", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: '4182e74d4ab0a154c6284385f92e8f23ff6afbff', name: "calendar", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: '621ebe36670152190d63086c3f4d046b3dd80304', for: "calendar-btn" }, t('Lcz_Calendar', { fallback: 'Calendar' })), h("ir-custom-button", { key: '048f1c3b26ed6e7e979594590b659924f3c5b5bb', href: "/acbookinglist.aspx", id: "rooms-btn", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: 'fecffac7d5b4999dbb17bbfce7feee56d6648345', name: "bed", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: '175d7ced3fba6c54ebc488ccdcd5b26cafac220a', for: "rooms-btn" }, t('Lcz_Bookings', { fallback: 'Bookings' })), h("ir-custom-button", { key: '45f08082a978f0c2fc825e91ba72fb7558f22be8', id: "departures-btn", href: "AcDepartures.aspx", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: 'c4da978c1ccb36c755aef4a87a55768b127164ac', name: "plane-departure", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: 'f1abd61325285989d9970d6629b08be69bf3b30e', for: "departures-btn" }, t('Lcz_CheckOuts', { fallback: 'Check-outs' })), h("ir-custom-button", { key: '49df82b70e99b79815bc87619c1d7bb45d24b21a', href: "/AcArrivals.aspx", id: "arrivals-btn", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: '5bd5aca95baf4c4794876d420ec4adaa8384a212', name: "plane-arrival", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: 'b5b88f55fa0998772824ecf2b1524256613ad185', for: "arrivals-btn" }, t('Lcz_CheckIns', { fallback: 'Check-ins' })), h("ir-notifications", { key: '4aca18d7d13c03c78974a05636ddf8ad3d152ead', propertyid: this.propertyid, ticket: this.ticket }), h("wa-dropdown", { key: '84bb5303db4618fe1cafdb89e35c599409006ce3' }, h("wa-avatar", { key: 'e71d480d8433dacfc108495267f657b213e95dee', slot: "trigger", style: { '--size': '2rem', 'marginInlineStart': '0.5rem' } }), h("wa-dropdown-item", { key: '40a0191502e6fab31e4f9bb90692682515cbf5b4' }, h("wa-icon", { key: 'dc73114cf6eb279f5b044452df68997ebf21eb27', slot: "icon", name: "globe" }), t('Lcz_ViewYourWebsite', { fallback: 'View Your Website' })), h("wa-dropdown-item", { key: '36a6f5702d1f71f41ac8579204dcbf5f704a2095' }, h("wa-icon", { key: '15f5235d0c24636443095aba83b710ecc9fc3d9a', slot: "icon", name: "arrow-up-right-from-square" }), "bookingmystay.com/A35"), h("wa-dropdown-item", { key: '3b6fd7919d77cbf7ac5ff634bdd87840b820a6e9', disabled: true }, h("wa-icon", { key: '573a73b6835d6061f06a4c1a659313343581ebaf', slot: "icon", name: "hashtag" }), "Property ID: 42"), h("wa-divider", { key: '61417f7709f1370a3f55e96a8800a4b79f61df12' }), h("wa-dropdown-item", { key: '5a7326a7ae98c902f3751a821f2c72e32208a61c' }, h("wa-icon", { key: '5a1f92d89688a80bf9d50e990fc78f99f5edd045', slot: "icon", name: "users" }), t('Lcz_ExtranetUsers', { fallback: 'Extranet Users' })), h("wa-dropdown-item", { key: '1741677945f1e115a209919c7aca7f88dc42804c' }, h("wa-icon", { key: '84551834ff5641acc2766a314d1fc535b97e94dc', slot: "icon", name: "lock" }), t('Lcz_ChangePassword', { fallback: 'Change Password' })), h("wa-divider", { key: 'db959fa0bbba1a474ed1d98aadd08f552007535a' }), h("wa-dropdown-item", { key: 'a46b7b389fe503c194aae8e9c474e8bbe4ad0244' }, h("wa-icon", { key: '6c731f8e9003ee58ec2585a48ca2c4bd4e3c7ac6', slot: "icon", name: "wallet" }), t('Lcz_Billing', { fallback: 'Billing' })), h("wa-divider", { key: 'a149e24e5523ba38bbe8ec0a2ef68a50e5f67de1' }), h("wa-dropdown-item", { key: 'e78a3b4f9e4f0d3432003995fbee887ed7e212f3', variant: "danger" }, h("wa-icon", { key: 'fc2d124bf0babe98ffc6e547999f73d478cdaf10', slot: "icon", name: "power-off" }), t('Lcz_Logout', { fallback: 'Logout' }))))), h("ir-menu-drawer", { key: 'c0ff1261c6b75a7371a7df0af568feffb829a1a5', dir: "rtl", ref: el => (this.menuDrawerRef = el) }, h("div", { key: '4ed3aacd358ef0602a64ec5ff504213adfd21814', slot: "label" }, h("img", { key: '618da0c079b319726b3eb6e60a1be1c91a55fa1b', style: { height: '24px' }, src: "\thttps://x.igloorooms.com/app-assets/images/logo/logo-dark.png", alt: "" })), h("ir-menu", { key: 'f6bb0cdd30c930d37aa2f34119e768e0a9bf5b06', dir: "rtl" }, h("ir-property-switcher", { key: '73925180eabba29792a0146524b1cfd50ee51069', ticket: this.ticket }), h("ir-menu-item", { key: '7cd8047c5970a2821eae1a8f724c67658c34b653', slot: "summary" }, t('Lcz_Property', { fallback: 'Property' })), h("ir-menu-item", { key: '5b2a3265f708f98e8539b836976cdb447b3eaf65', href: "acdashboard.aspx" }, t('Lcz_Dashboard', { fallback: 'Dashboard' })), h("ir-menu-item", { key: '9f870ae899a3667cd659d62679d4a358999bb7b8', href: "frontdesk.aspx" }, t('Lcz_Frontdesk', { fallback: 'Frontdesk' })), h("ir-menu-item", { key: '2a742780de97588e2fbb6cabbc122ee745453e83', href: "acratesallotment.aspx" }, t('Lcz_Inventory', { fallback: 'Inventory' })), h("ir-menu-item", { key: '22a2701fb6a5c2e51b023ae5eb0986c6a2bdc055', href: "frontdesk.aspx" }, t('Lcz_Frontdesk', { fallback: 'Frontdesk' })), h("wa-divider", { key: '6921a716dd5240aa0504dc0821ed999c9da76e15' }), h("p", { key: '0551a20bcc05d22c1266b1d8e734956c3577c607', style: { margin: '0', marginBottom: '0.5rem' } }, t('Lcz_Property', { fallback: 'Property' })), h("ir-menu-item", { key: '1697b76df342da7404eacee63c1359c88fc60c2e', slot: "summary" }, t('Lcz_Property', { fallback: 'Property' })), h("ir-menu-item", { key: '8db97bbdf8323a0850f712037e577c789bbf7667', href: "acdashboard.aspx" }, t('Lcz_Dashboard', { fallback: 'Dashboard' })), h("ir-menu-item", { key: 'bbf98196028d0cadbde615b82b3453c34c7f6b25', href: "frontdesk.aspx" }, t('Lcz_Frontdesk', { fallback: 'Frontdesk' })), h("ir-menu-item", { key: 'efb2a7c257f345eaa87ca418ad17d7da1527e328', href: "acratesallotment.aspx" }, t('Lcz_Inventory', { fallback: 'Inventory' })), h("ir-menu-group", { key: '176417db1a2b5f25ec64c24fd7dea9f623e1d83c', groupName: "sub-property" }, h("ir-menu-item", { key: 'c29887668ae20aab46ff320269ea52a698e1a90a', slot: "summary" }, t('Lcz_Marketing', { fallback: 'Marketing' })), h("ir-menu-item", { key: '02a1a6b814460565d1a3023cf63fc6d1dee74fe7', href: "acpromodiscounts.aspx" }, t('Lcz_Discounts', { fallback: 'Discounts' })), h("ir-menu-item", { key: '90c04fd7d77743bb341e307e9f297a966512e8dd', href: "acautomatedemails.aspx" }, t('Lcz_AutomatedEmails', { fallback: 'Automated Emails' }))), h("ir-menu-group", { key: '960999842ff095d921622535a8d4513bde9aa960', groupName: "sub-property" }, h("ir-menu-item", { key: '481defe28523bcbf6344ccf237ceb345a1962618', slot: "summary" }, t('Lcz_Bookings', { fallback: 'Bookings' })), h("ir-menu-item", { key: 'bccf081eb0942ca6a946d9da6ee3b33a6e5998a6', href: "/acbookinglist.aspx" }, t('Lcz_BookingsList', { fallback: 'Bookings List' })), h("ir-menu-item", { key: '7b1709fcd04b84dbb54a378a415fbaf32c16cff0', href: "/AcArrivals.aspx" }, t('Lcz_CheckIns', { fallback: 'Check-ins' })), h("ir-menu-item", { key: 'b8eb34b6dca08123d930a6996806a97f1111dd21', href: "/AcDepartures.aspx" }, t('Lcz_CheckOuts', { fallback: 'Check-outs' }))), h("ir-menu-group", { key: 'd2173573718898c8b6d4d7fd75c3ea14d193e06f', groupName: "sub-property" }, h("ir-menu-item", { key: 'a368bbe1b5629b297cb46877e58f6852cb59256e', slot: "summary" }, t('Lcz_Settings', { fallback: 'Settings' })), h("ir-menu-item", { key: 'c7c548daae016a2e93c9f0bc63fff6058188c0f9', href: "acgeneral.aspx" }, t('Lcz_GeneralInfo', { fallback: 'General Info' })), h("ir-menu-item", { key: 'fa8aefd24372c60985339445c7f20f934f76aeeb', href: "acamenities.aspx", badge: "    \u062C\u062F\u064A\u062F" }, "\u0627\u0644\u0645\u0631\u0627\u0641\u0642 \u0648\u0627\u0644\u062E\u062F\u0645\u0627\u062A"), h("ir-menu-item", { key: 'aec39381a94158067a20475214ba7a5ccff4df11', href: "acdescriptions.aspx" }, t('Lcz_Descriptions', { fallback: 'Descriptions' })), h("ir-menu-item", { key: '873fe968682a5d705cb91f9afc33dcda1a75c5bc', href: "acconcan.aspx" }, t('Lcz_Policies', { fallback: 'Policies' })), h("ir-menu-item", { key: '9a7a29b5953a056a847b69767e8f30235b24b1ea', href: "accommtax.aspx" }, t('Lcz_MoneyMatters', { fallback: 'Money Matters' })), h("ir-menu-item", { key: '4e7943c6a5b452ebd870ac7d95b6549a23988966', href: "acroomcategories.aspx" }, t('Lcz_RoomsAndRatePlans', { fallback: 'Rooms & Rate Plans' })), h("ir-menu-item", { key: '84268d9898839f985291e205278e40d22a6444e1', href: "ACHousekeeping.aspx" }, t('Lcz_HouseKeepingAndCheckInSetup', { fallback: 'Housekeeping & Check-In Setup' })), h("ir-menu-item", { key: 'a6d9c3a75a16e5964a59c6ed653263380fdaf46a', href: "actravelagents.aspx" }, t('Lcz_AgentsAndGroups', { fallback: 'Agents and Groups' })), h("ir-menu-item", { key: '29f1cc9fa61edcea01c1c38ff44fc77dbab716f6', href: "acimagegallery.aspx" }, t('Lcz_ImageGallery', { fallback: 'Image Gallery' })), h("ir-menu-item", { key: '437bb28d7879bdaff3bad91538d38c3f54a84341', href: "acpickups.aspx" }, t('Lcz_PickupServices', { fallback: 'Pickup Services' })), h("ir-menu-item", { key: '1f52b17c853c706cb7bda1e780a081b3b61341bb', href: "acintegrations.aspx" }, t('Lcz_Integrations', { fallback: 'Integrations' })), h("ir-menu-item", { key: '8c4113ca5a81772d06ded3b098f30d5149d19ba6', href: "acthemingwebsite.aspx" }, t('Lcz_ISpace', { fallback: 'iSPACE' })), h("ir-menu-item", { key: 'eac1ddcd364e016db3a228a64c677d3455a63744', href: "acigloochannel.aspx" }, t('Lcz_IChannel', { fallback: 'iCHANNEL' })), h("ir-menu-item", { key: '1f2fb6426d02a0113a26da8bc86c24c2d1a732d5', href: "iSwitch.aspx" }, t('Lcz_ISwitch', { fallback: 'iSWITCH' }))), h("ir-menu-group", { key: '793b516619c195c801f7ad22d124cc6bb5ea7c1c', groupName: "sub-property" }, h("ir-menu-item", { key: 'd6356b1af483fc42f53c56766aeea489e44fb61e', slot: "summary" }, t('Lcz_Reports', { fallback: 'Reports' })), h("ir-menu-item", { key: '62e5cb7d2657e1a873c629c99b98cb7ec736f382', href: "ACHousekeepingTasks.aspx" }, t('Lcz_HousekeepingTasks', { fallback: 'Housekeeping Tasks' })), h("ir-menu-item", { key: '9377c9c75f5ec459926dc46c8c3331cf50116ade', href: "acmemberlist.aspx" }, t('Lcz_Guests', { fallback: 'Guests' })), h("ir-menu-item", { key: 'a7b066f931c3742aa5fbf4cc5b8f7b946783ea2a', href: "acsalesstatistics.aspx" }, t('Lcz_SalesStatistics', { fallback: 'Sales Statistics' })), h("ir-menu-item", { key: '46947aff730123e565b9e42c0c6563c35cfb1115', href: "acsalesbychannel.aspx" }, t('Lcz_SalesByChannel', { fallback: 'Sales by Channel' })), h("ir-menu-item", { key: '957f0065b48b4eea98fad0517e5dc7838048eb06', href: "acsalesbycountry.aspx" }, t('Lcz_SalesByCountry', { fallback: 'Sales by Country' })), h("ir-menu-item", { key: '9ca305e5918209565027610766a782f6f5839695', href: "ACDailyOccupancy.aspx" }, t('Lcz_DailyOccupancy', { fallback: 'Daily Occupancy' })), h("ir-menu-item", { key: '44a0d3896d2ff91263d51a796f7c18c9b88c4ec8', href: "acaccountingreport.aspx" }, t('Lcz_AccountingReport', { fallback: 'Accounting Report' })), h("ir-menu-item", { key: '112dd06a876bb9a4f58b30a51a60bd308f54a0e2', href: "/", selected: true, id: "hello" }, "Hello"))), h("div", { key: 'b684c08884423e93df1d10948fb2ea8dd4fd044a', class: "menu-footer", slot: "footer", style: { textAlign: 'start' } }, h("h4", { key: 'b077c44b5ebb8bf50afc257253eca9e23bc9f08f' }, "A35"), h("span", { key: 'b6d2d394b31b0de3cc70e9e43faced23eac8a8cc', style: { fontSize: '0.875rem' } }, "lorem@noemail.com"))), h("div", { key: 'b1c16927d078bd3ebb940d62439e251f145a822b' }, h("ir-translatable-textarea", { key: '194084f5bfde9057cd384051c3ce76c6df63e604' }), h("ir-pms-payment-due-alert", { key: 'd5e603abe5ca98ae50327a9040cc1eb9f26a4471', propertyid: this.propertyid ? Number(this.propertyid) : null, ticket: this.ticket }), h("div", { key: '76ab40a5eafb29f80d8fc92f376bfdb09c55accd', style: { height: '200vh', padding: '1rem', background: 'white' } }, h("div", { key: 'e0514403b8e35e4df629673ab6e66ca25e17304e', class: 'd-flex' }, h("ir-input", { key: 'd2fe5d5561b0e2accc5c36625f7fca1ec8ddd95d', label: "Hello world", size: "s" }), h("ir-text-editor", { key: '851a4b9bb9c6cc036f0dd8c458077ce4fe08ab58', size: "s", hint: "lola", label: "Hello world" })), h("ir-text-editor", { key: '75bda137e621db6f27127d438eb6d816e47dcc88', size: 'm', toolbarConfig: {
                undo: true,
                redo: true,
                color: true,
                align: true,
                background: true,
                link: true,
                list: ['bullet', 'ordered'],
            }, onTextChange: e => console.log(e.detail), appearance: 'filled', label: "Hello world" }), h("ir-text-editor", { key: 'e6d3c00b6904ec3c7a1dc5cb073ec6c8f109b092', size: "xl", appearance: 'filled-outlined', label: "Hello world" })), h("ir-input", { key: '27d21535180c972ad7d1993caeaf47e99e2cc3a2', mask: "price" }))));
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
