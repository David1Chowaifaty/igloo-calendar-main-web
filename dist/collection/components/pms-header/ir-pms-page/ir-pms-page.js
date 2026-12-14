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
        return (h("div", { key: '17eab2cdbf5f467970c8e6aee881023d638e705f' }, h("ir-interceptor", { key: '41487be87c88d35912632b54831de00d1bd78620' }), h("ir-toast", { key: 'f8422c2b6c6058a425906b74f54bbd9f1d01212f' }), h("header", { key: '329e851f57cf958a632de67c1c0c4d0567cdc39f', class: "app-header", dir: "rtl" }, h("div", { key: 'e393a117da09ada982d031aac79ff892a3d089a6', class: "app-header__left" }, h("ir-custom-button", { key: 'bacd0f8aecac80ebdc1b9c0c639bc52223f3b274', onClickHandler: () => this.menuDrawerRef.openDrawer(), size: "s", appearance: "plain", variant: "neutral", class: "header-action" }, h("wa-icon", { key: '76a37f3fa666dd8b0257efac01fe5f57a0c15502', name: "bars", style: { fontSize: '1.2rem' } })), h("ir-property-switcher", { key: '1328fcbd208fa551c9e1d262c6bd188df240085e', ticket: this.ticket })), h("div", { key: '6c3be39d2b586bc1b7b00ce4a44c50048634f170', class: "app-header__center" }, h("ir-pms-search", { key: '62cd3979fd4539a25821fb1b2882832c4044fda7', "onCombobox-select": e => {
                console.log(e.detail);
            }, ticket: this.ticket, propertyid: this.propertyid, language: this.language, class: "header-search" })), h("div", { key: '0cd7f67276da50a8a5ab485bf3ed24e1ebee8ac7', class: "app-header__right" }, h("ir-booking-new-form", { key: '4edd6b1d103e50f6eb6b020cabc0174e0e419805', dir: "rtl", language: "ar", ticket: this.ticket, "prop:propertyid": this.propertyid }, h("ir-custom-button", { key: '7ad0bbcc2d86f9ea4ebca86a5ff6368ea1e35f57', slot: "trigger", id: "add-booking-btn", size: "s", appearance: "plain", variant: "brand" }, h("wa-icon", { key: '60a8507f2ee01f4be680c80c17293fa1e4402454', name: "circle-plus", style: { fontSize: '1.2rem' } }))), h("wa-tooltip", { key: '584aaa29f63e25edc3dd6bd61aba3f4e72149e4d', for: "add-booking-btn" }, t('Lcz_NewBooking', { fallback: 'New booking' })), h("ir-custom-button", { key: 'be6d4ffbf2987e2d2ab84134190d61aab981aeb0', id: "calendar-btn", href: "/frontdesk.aspx", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: 'b89568d9dd832ff6f3cf2198f191093093dfef0a', name: "calendar", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: '0ee5976012bde83f5e2cd9b43b1992f1ca941fad', for: "calendar-btn" }, t('Lcz_Calendar', { fallback: 'Calendar' })), h("ir-custom-button", { key: '0d28b183d3950929152d34b624b4f123524e7ef0', href: "/acbookinglist.aspx", id: "rooms-btn", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: 'de20d12af3999adf24a4b0829716588842bdabf3', name: "bed", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: '2fdd464191227d32df6ddddcb1b89abefafef44d', for: "rooms-btn" }, t('Lcz_Bookings', { fallback: 'Bookings' })), h("ir-custom-button", { key: '4572ef7dd3430acadcc23e2c12570ad653e2cf40', id: "departures-btn", href: "AcDepartures.aspx", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: '0836c8ccb9d98e9ea51f58d7bdce73fc0f99c082', name: "plane-departure", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: '593bf72ce2eabb1e8db1c6fa5502d78413646cba', for: "departures-btn" }, t('Lcz_CheckOuts', { fallback: 'Check-outs' })), h("ir-custom-button", { key: '5b3e5dd9009530b3578b62fc2e1347cdb2af6f76', href: "/AcArrivals.aspx", id: "arrivals-btn", size: "s", appearance: "plain", class: "header-desktop-only" }, h("wa-icon", { key: 'd30d88f4ecb07da682c12799f7ff4ab8b6cb5ac5', name: "plane-arrival", style: { fontSize: '1.2rem' } })), h("wa-tooltip", { key: '8ff0a0a3ab0500dec8dba79e3d725c9bf70fcae2', for: "arrivals-btn" }, t('Lcz_CheckIns', { fallback: 'Check-ins' })), h("ir-notifications", { key: 'd738a1c2eb16937295e246a6cf8faad25c14b4ad', propertyid: this.propertyid, ticket: this.ticket }), h("wa-dropdown", { key: '81dbdcf713736b1d04614dd7cc384e410ae67763' }, h("wa-avatar", { key: '7c29064f48d0ac1200f28bb46fb57baccf558666', slot: "trigger", style: { '--size': '2rem', 'marginInlineStart': '0.5rem' } }), h("wa-dropdown-item", { key: '525e0331ae0656f8288745b4b9dfffacf7c4ce67' }, h("wa-icon", { key: '53561971b9ccf683fa59dab80c0cc31a4f67f0ad', slot: "icon", name: "globe" }), t('Lcz_ViewYourWebsite', { fallback: 'View Your Website' })), h("wa-dropdown-item", { key: '16357a5c57aca9098d9328e7e17c3aee66d89b97' }, h("wa-icon", { key: 'a41e7206ea01f2f0deb47dd702fcfea6c20e7d88', slot: "icon", name: "arrow-up-right-from-square" }), "bookingmystay.com/A35"), h("wa-dropdown-item", { key: '6a42069136d28e06f208e8740ea5b7ffd709af96', disabled: true }, h("wa-icon", { key: '5c40eac97866fdf94ce64a815a63b5c5d3ab7c40', slot: "icon", name: "hashtag" }), "Property ID: 42"), h("wa-divider", { key: '0b1638b66c77258da0f613fc7f53b154908cf427' }), h("wa-dropdown-item", { key: 'c95fbc664919db70877edbd4e90d79c321ba0514' }, h("wa-icon", { key: '902130cbc15d1a13ea2f6ae27c19688de3274ef3', slot: "icon", name: "users" }), t('Lcz_ExtranetUsers', { fallback: 'Extranet Users' })), h("wa-dropdown-item", { key: '5e366e5a38d35a2ea34fa50da7417ca5a1b6ad27' }, h("wa-icon", { key: 'd2c49faf56b53672f943de02ee86611b2da60810', slot: "icon", name: "lock" }), t('Lcz_ChangePassword', { fallback: 'Change Password' })), h("wa-divider", { key: 'ff197c565e2ec1f351ec374ba395d0265e906582' }), h("wa-dropdown-item", { key: '289489754492d871598c128e22ce2a8810fa8c20' }, h("wa-icon", { key: '1b7ff74af25ce0c35908aedfe204cc5cfb267c11', slot: "icon", name: "wallet" }), t('Lcz_Billing', { fallback: 'Billing' })), h("wa-divider", { key: 'ba93f530597c544e0759a01f3673f2b7980fe882' }), h("wa-dropdown-item", { key: 'f93dadcecae134603883beee8ef09c091b03f0e6', variant: "danger" }, h("wa-icon", { key: '2c73d92553cdd0f3fd7c3676c912e05f06c1cb1a', slot: "icon", name: "power-off" }), t('Lcz_Logout', { fallback: 'Logout' }))))), h("ir-menu-drawer", { key: '13877cf4e70bf8ed9364822e767f89aab28b0fb8', dir: "rtl", ref: el => (this.menuDrawerRef = el) }, h("div", { key: '6cdbee8c65945b86268fe47151e48f40173e067e', slot: "label" }, h("img", { key: '43600527faca41468c0ef97c2f53373bd8f9797d', style: { height: '24px' }, src: "\thttps://x.igloorooms.com/app-assets/images/logo/logo-dark.png", alt: "" })), h("ir-menu", { key: 'cb59f0e16b293e8ac71541332b99eeb400b90c0a', dir: "rtl" }, h("ir-property-switcher", { key: '2a0d946f7e7f5c0da1249855f29b3c131a48a8d3', ticket: this.ticket }), h("ir-menu-item", { key: 'e96e88078b2ca849c03d44e6f926d774120e8d6a', slot: "summary" }, t('Lcz_Property', { fallback: 'Property' })), h("ir-menu-item", { key: 'b0ee363e0a852496af5710d8ee46c52d54b4a6b3', href: "acdashboard.aspx" }, t('Lcz_Dashboard', { fallback: 'Dashboard' })), h("ir-menu-item", { key: 'e4a7d803139f4b886236cd881c432f6ec8534d76', href: "frontdesk.aspx" }, t('Lcz_Frontdesk', { fallback: 'Frontdesk' })), h("ir-menu-item", { key: '9702eb8b9e4e4f33ac477de09a15cd056229b00c', href: "acratesallotment.aspx" }, t('Lcz_Inventory', { fallback: 'Inventory' })), h("ir-menu-item", { key: '6383b141645575359e5461b423a7cf5b7f000330', href: "frontdesk.aspx" }, t('Lcz_Frontdesk', { fallback: 'Frontdesk' })), h("wa-divider", { key: 'a7c8e82000d8df6ac8eee10e8a8fda7b458769e8' }), h("p", { key: 'cf32d5202af5414a5ff9f53de1fc12af10761e45', style: { margin: '0', marginBottom: '0.5rem' } }, t('Lcz_Property', { fallback: 'Property' })), h("ir-menu-item", { key: '962536fd9117e2c6965ade0f9d556f84e8c94dfc', slot: "summary" }, t('Lcz_Property', { fallback: 'Property' })), h("ir-menu-item", { key: 'eb83af414dee44cdb562df7f7c53acc5da0aa92a', href: "acdashboard.aspx" }, t('Lcz_Dashboard', { fallback: 'Dashboard' })), h("ir-menu-item", { key: 'c1d7b4e22a7758813875de9e13f8b26a752028be', href: "frontdesk.aspx" }, t('Lcz_Frontdesk', { fallback: 'Frontdesk' })), h("ir-menu-item", { key: 'b3da65b96cbfe1130645008e90a531f8edcc3d94', href: "acratesallotment.aspx" }, t('Lcz_Inventory', { fallback: 'Inventory' })), h("ir-menu-group", { key: '3e2f99a607c2cffd298ac9018881fbdc67a4c7f9', groupName: "sub-property" }, h("ir-menu-item", { key: '19457ea13dcad5d42540c4fa9ba6d1623e2d92f4', slot: "summary" }, t('Lcz_Marketing', { fallback: 'Marketing' })), h("ir-menu-item", { key: '8f81068e18334f3d9170ddb56430e1b237fb8b07', href: "acpromodiscounts.aspx" }, t('Lcz_Discounts', { fallback: 'Discounts' })), h("ir-menu-item", { key: 'fa5ac8fa5e54ba179eb9eab9c461b94ed950a6a1', href: "acautomatedemails.aspx" }, t('Lcz_AutomatedEmails', { fallback: 'Automated Emails' }))), h("ir-menu-group", { key: '1a8070715d2e4bb0fc824b60714e0474445451d0', groupName: "sub-property" }, h("ir-menu-item", { key: 'd6ba41511807b9dc4697928992d222e433f16cf8', slot: "summary" }, t('Lcz_Bookings', { fallback: 'Bookings' })), h("ir-menu-item", { key: '9bd6410c00161d46d40ca2f4f2f708278f0ebc27', href: "/acbookinglist.aspx" }, t('Lcz_BookingsList', { fallback: 'Bookings List' })), h("ir-menu-item", { key: '1080548026659327a48a9257923dc0b4b2087a9c', href: "/AcArrivals.aspx" }, t('Lcz_CheckIns', { fallback: 'Check-ins' })), h("ir-menu-item", { key: 'e0e5bc4baa2a2618e388144d0aff48856622931d', href: "/AcDepartures.aspx" }, t('Lcz_CheckOuts', { fallback: 'Check-outs' }))), h("ir-menu-group", { key: '4753e6237b7bac6e9e63cfddc00171f8da71df14', groupName: "sub-property" }, h("ir-menu-item", { key: 'a37a44ca0a9c9e6c8d1391c9a54555e2059fe1ae', slot: "summary" }, t('Lcz_Settings', { fallback: 'Settings' })), h("ir-menu-item", { key: '59d202d5c08d571c6092e9a24bbaff86a17fe212', href: "acgeneral.aspx" }, t('Lcz_GeneralInfo', { fallback: 'General Info' })), h("ir-menu-item", { key: '569774f074d11bc29a910c292c45d2573fd1211f', href: "acamenities.aspx", badge: "    \u062C\u062F\u064A\u062F" }, "\u0627\u0644\u0645\u0631\u0627\u0641\u0642 \u0648\u0627\u0644\u062E\u062F\u0645\u0627\u062A"), h("ir-menu-item", { key: '12da133a82240a3a471141c6c8086ba7f44d58d6', href: "acdescriptions.aspx" }, t('Lcz_Descriptions', { fallback: 'Descriptions' })), h("ir-menu-item", { key: '59ace8363e64cadf82109eb4b8e64e95bc011ef9', href: "acconcan.aspx" }, t('Lcz_Policies', { fallback: 'Policies' })), h("ir-menu-item", { key: 'a877cbd69291f453224457513b65f589e32450d8', href: "accommtax.aspx" }, t('Lcz_MoneyMatters', { fallback: 'Money Matters' })), h("ir-menu-item", { key: '6425f4ff43892d88a3cfd46d186b43b21fd9644f', href: "acroomcategories.aspx" }, t('Lcz_RoomsAndRatePlans', { fallback: 'Rooms & Rate Plans' })), h("ir-menu-item", { key: '23e04a593a9a90f586422f026ef55bc3fb14d126', href: "ACHousekeeping.aspx" }, t('Lcz_HouseKeepingAndCheckInSetup', { fallback: 'Housekeeping & Check-In Setup' })), h("ir-menu-item", { key: 'eba9c05e376c6b544d8a6c471dba65d63d3296cf', href: "actravelagents.aspx" }, t('Lcz_AgentsAndGroups', { fallback: 'Agents and Groups' })), h("ir-menu-item", { key: '58d12d1a45d43011e8ce891406c7f5f4b5c7797f', href: "acimagegallery.aspx" }, t('Lcz_ImageGallery', { fallback: 'Image Gallery' })), h("ir-menu-item", { key: 'a1f34c2be62f092654176a086a2334c2c4806bb3', href: "acpickups.aspx" }, t('Lcz_PickupServices', { fallback: 'Pickup Services' })), h("ir-menu-item", { key: 'fb405137c7ac2e3cfa1cfaee31fcad440f9a2079', href: "acintegrations.aspx" }, t('Lcz_Integrations', { fallback: 'Integrations' })), h("ir-menu-item", { key: '778df365cd536f839463bd0128c6425afd9e0260', href: "acthemingwebsite.aspx" }, t('Lcz_ISpace', { fallback: 'iSPACE' })), h("ir-menu-item", { key: 'd3078aef4cc218911f50ad100bb57fd7d432f487', href: "acigloochannel.aspx" }, t('Lcz_IChannel', { fallback: 'iCHANNEL' })), h("ir-menu-item", { key: '2f1e8d95ecad4cc167e529782ee33ce3b02d2700', href: "iSwitch.aspx" }, t('Lcz_ISwitch', { fallback: 'iSWITCH' }))), h("ir-menu-group", { key: '68cb514e327a9df1d9dceecebdc1f8a1aba2bc39', groupName: "sub-property" }, h("ir-menu-item", { key: '444c441bd96147c936d429fd971ac3944744b0a8', slot: "summary" }, t('Lcz_Reports', { fallback: 'Reports' })), h("ir-menu-item", { key: '3b9740624b8cd9f429b0901cf0ace96cbfa59931', href: "ACHousekeepingTasks.aspx" }, t('Lcz_HousekeepingTasks', { fallback: 'Housekeeping Tasks' })), h("ir-menu-item", { key: 'bc662da2047b1bf1be29fac7f063098fb83e0d0a', href: "acmemberlist.aspx" }, t('Lcz_Guests', { fallback: 'Guests' })), h("ir-menu-item", { key: 'ed69da0e19307868205c9e1bf1d9e26be8539179', href: "acsalesstatistics.aspx" }, t('Lcz_SalesStatistics', { fallback: 'Sales Statistics' })), h("ir-menu-item", { key: '2121a2d0aaa240bb1e4d7c5ac0c711f52f921995', href: "acsalesbychannel.aspx" }, t('Lcz_SalesByChannel', { fallback: 'Sales by Channel' })), h("ir-menu-item", { key: 'cfa6587eb420b451a96132e000c62c5b58ff2f26', href: "acsalesbycountry.aspx" }, t('Lcz_SalesByCountry', { fallback: 'Sales by Country' })), h("ir-menu-item", { key: '6b6e6e816a74ce821a1c985f79d1becae2e23ed4', href: "ACDailyOccupancy.aspx" }, t('Lcz_DailyOccupancy', { fallback: 'Daily Occupancy' })), h("ir-menu-item", { key: '65a0f50980b8ace71cc499e1ca98f7e9af593a72', href: "acaccountingreport.aspx" }, t('Lcz_AccountingReport', { fallback: 'Accounting Report' })), h("ir-menu-item", { key: '4a354ea84e78937206bacb5a1adefe4e413037f0', href: "/", selected: true, id: "hello" }, "Hello"))), h("div", { key: 'c2c0d134ba430276ae743d9f3db2605a0b4f0ac6', class: "menu-footer", slot: "footer", style: { textAlign: 'start' } }, h("h4", { key: '14fb97c8bd09cc3ce01df0baf75564e11dafd443' }, "A35"), h("span", { key: '756e357d1ffefe50a2a25209bdc89f69878d3641', style: { fontSize: '0.875rem' } }, "lorem@noemail.com"))), h("div", { key: '267195b47e00489a437a0c4a7f6eb72923b17b73' }, h("ir-translatable-textarea", { key: '753e79ffaae92c8014803c72337b98726660dcbc' }), h("ir-pms-payment-due-alert", { key: '932a11378ded43bfc79795a4a571d6919c6603bf', propertyid: this.propertyid ? Number(this.propertyid) : null, ticket: this.ticket }), h("div", { key: '9702a55554db19d4b8ddf8b5d750bb7bc99a88c5', style: { height: '200vh', padding: '1rem', background: 'white' } }, h("div", { key: 'b311b3e410fca182619282e091de3579c9870ad1', class: 'd-flex' }, h("ir-input", { key: '07e95bcef5a729bd82769cb6a07c4b8b8af1613c', label: "Hello world", size: "s" }), h("ir-text-editor", { key: 'ecf549f9196ef6d6a23e3f6bb05685b9077bc483', size: "s", hint: "lola", label: "Hello world" })), h("ir-text-editor", { key: '44a5c1a94a9a62e9145a2dc24e791c432dca1b11', size: 'm', toolbarConfig: {
                undo: true,
                redo: true,
                color: true,
                align: true,
                background: true,
                link: true,
                list: ['bullet', 'ordered'],
            }, onTextChange: e => console.log(e.detail), appearance: 'filled', label: "Hello world" }), h("ir-text-editor", { key: 'c457e106cb64a3d8a615f21448f18139522277fa', size: "xl", appearance: 'filled-outlined', label: "Hello world" })), h("ir-input", { key: 'bb948cf3f3373c09c71b4c1f1a92f3c7c3712ed3', mask: "price" }))));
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
