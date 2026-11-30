import app_store from "../../../../stores/app.store";
import localizedWords from "../../../../stores/localization.store";
import { formatAmount } from "../../../../utils/utils";
import { Host, h } from "@stencil/core";
export class IrFacilities {
    getTotalAmenities() {
        var _a, _b;
        const set = new Set();
        (_b = (_a = app_store.property) === null || _a === void 0 ? void 0 : _a.amenities) === null || _b === void 0 ? void 0 : _b.forEach(a => {
            if (a.amenity_type !== 'room') {
                set.add(a.amenity_type);
            }
        });
        return set.size;
    }
    render() {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _0, _1, _2, _3, _4, _5, _6, _7, _8, _9;
        return (h(Host, { key: 'a14188d67930bd33d1ac52d7e0ea7c63d04cc6f8' }, h("div", { key: '297422dbe59cb2f5cfc0d6eb8732c2348582ba3a', class: "facilities-container space-y-5 bg-gray-100 p-6" }, h("div", { key: '7023300f9424e4cfb8bb379ce2f1b4f9e2dc2464', class: "flex  items-center gap-4" }, h("ir-icons", { key: '1517733bc9042daabf711dd717a7d73694b64fbf', name: "clock" }), ((_a = app_store.property) === null || _a === void 0 ? void 0 : _a.time_constraints.check_in_from) && ((_b = app_store.property) === null || _b === void 0 ? void 0 : _b.time_constraints.check_in_till) ? (h("p", null, localizedWords.entries.Lcz_CheckInFromUntil.replace('%1', (_c = app_store.property) === null || _c === void 0 ? void 0 : _c.time_constraints.check_in_from).replace('%2', (_d = app_store.property) === null || _d === void 0 ? void 0 : _d.time_constraints.check_in_till))) : ((_e = app_store.property) === null || _e === void 0 ? void 0 : _e.time_constraints.check_in_from) ? (h("p", null, localizedWords.entries.Lcz_CheckIn, ":", (_f = app_store.property) === null || _f === void 0 ? void 0 :
            _f.time_constraints.check_in_from)) : null, h("p", { key: 'c0347633afb0153c4aeed91199b476c36296254a' }, localizedWords.entries.Lcz_CheckOut, ":", (_g = app_store.property) === null || _g === void 0 ? void 0 :
            _g.time_constraints.check_out_till)), ((_h = app_store.property) === null || _h === void 0 ? void 0 : _h.internet_offering.public_internet_statement) && (h("div", { key: 'd1c7069a7f205468941b1552a3b7a43137e0b4fc', class: "flex items-center gap-4" }, h("ir-icons", { key: '076a3ba399346415619145dabf7ea79eae2829e1', name: "wifi" }), h("p", { key: 'da200de3efb965b7ff9422d89b38ed1936023020' }, localizedWords.entries.Lcz_PublicAreas, ": ", h("span", { key: '22b50cdc4f6b16b4e5b2a678cc37016fdeef4f0b', class: "text-[var(--ir-green)]" }, (_j = app_store.property) === null || _j === void 0 ? void 0 : _j.internet_offering.public_internet_statement)), ((_k = app_store.property) === null || _k === void 0 ? void 0 : _k.internet_offering.is_room_internet_free) && (h("p", { key: 'ed950de59cbcc7bba6090614ae2a731b1da06b71' }, localizedWords.entries.Lcz_Rooms, ": ", h("span", { key: '016e73cbaa83df006961718f83253437b9d49c29', class: "text-[var(--ir-green)]" }, localizedWords.entries.Lcz_FreeInternet))))), ((_l = app_store.property) === null || _l === void 0 ? void 0 : _l.parking_offering.title) && (h("div", { key: '0ec29e6a712a3503fcdd09e5acb9e1b698b2da80', class: "flex items-center gap-4" }, h("ir-icons", { key: '059f69c53d54b4322f9520cf453736350f10e393', name: "car" }), h("p", { key: '955ad19666a9739306355d18b2ec05dfcb6ffa08' }, (_m = app_store.property) === null || _m === void 0 ? void 0 :
            _m.parking_offering.title, ' ', Number((_o = app_store.property) === null || _o === void 0 ? void 0 : _o.parking_offering.pricing) > 0 && (h("span", { key: 'bbfbc4d3c02cc82fd761c698c9b3e8b7e0494cad' }, localizedWords.entries.Lcz_At, " ", formatAmount((_p = app_store.property) === null || _p === void 0 ? void 0 : _p.parking_offering.pricing, app_store.userPreferences.currency_id), "/", (_q = app_store.property) === null || _q === void 0 ? void 0 :
            _q.parking_offering.schedule))))), ((_r = app_store.property) === null || _r === void 0 ? void 0 : _r.pets_acceptance.title) && (h("div", { key: '9d800457fb9cc38de6a7405c4f45934d6e5cea64', class: "flex items-center gap-4" }, h("ir-icons", { key: 'ab5b93f4b97242d47d56052beafb569fbab88785', name: "pets" }), h("p", { key: '832f602ae4d2a127840efec04b4282f7a54b78d4' }, (_s = app_store.property) === null || _s === void 0 ? void 0 : _s.pets_acceptance.title))), ((_t = app_store.property) === null || _t === void 0 ? void 0 : _t.baby_cot_offering.title) && (h("div", { key: '1ad28fc53bd11c44cb06bcbacffb514357e12b49', class: "flex items-center gap-4" }, h("ir-icons", { key: '8b0c96d011fb229937528e33a9160d705dc5efc5', name: "baby" }), h("p", { key: '7d97f911bc4e63277e7b09bb1b437307e650e795' }, (_u = app_store.property) === null || _u === void 0 ? void 0 : _u.baby_cot_offering.title))), ((_v = app_store.property) === null || _v === void 0 ? void 0 : _v.amenities.some(a => !['property', 'activity', 'service'].includes(a.amenity_type))) && (h("div", { key: '8889f584c06ff107ca54bae529971e2c7b446b71', class: "property_amenities", "data-total": this.getTotalAmenities() }, ((_w = app_store.property) === null || _w === void 0 ? void 0 : _w.amenities.some(a => a.amenity_type === 'property')) && (h("div", { key: '0eb0ffa804f5913a6e44ae1cc3c68f775763f3af', class: "flex gap-4 " }, h("ir-icons", { key: 'ce06965c8e07db85e7da275a7a581f843f67a66b', name: "home" }), h("ul", { key: '00bbbd90482ca46e763e0212b4b0fbfead0c7889' }, h("li", { key: '1a51baa89bab1bc9bc0f657e17ce920748f3294c', class: "text-start font-medium" }, localizedWords.entries.Lcz_PropertyFacilities), (_x = app_store.property) === null || _x === void 0 ? void 0 :
            _x.amenities.map(aminity => {
                if (aminity.amenity_type !== 'property') {
                    return null;
                }
                return (h("li", { key: aminity.code, class: "text-start" }, aminity.description));
            })))), ((_y = app_store.property) === null || _y === void 0 ? void 0 : _y.amenities.some(a => a.amenity_type === 'activity')) && (h("div", { key: '45e36428a0b8ae66f692bb714b078dc97fcb8e30', class: "flex gap-4" }, h("ir-icons", { key: 'b9f8999ae18f72a8575bcd39efd2c37ecd9d5245', name: "football" }), h("ul", { key: '1f7d867e9b31fcd4ad2ff5ed46f5ed1c0a8a0fd7' }, h("li", { key: 'be655ebdded404f92ab7c035a5e573849782d8f4', class: "text-start font-medium" }, localizedWords.entries.Lcz_Activities), (_z = app_store.property) === null || _z === void 0 ? void 0 :
            _z.amenities.map(aminity => {
                if (aminity.amenity_type !== 'activity') {
                    return null;
                }
                return (h("li", { class: "text-start", key: aminity.code }, aminity.description));
            })))), ((_0 = app_store.property) === null || _0 === void 0 ? void 0 : _0.amenities.some(a => a.amenity_type === 'service')) && (h("div", { key: '2acf6b3e6b4cd3654ae4de03e8ad364f19618d63', class: "flex gap-4 " }, h("ir-icons", { key: '557c11a65ec13ea13de034990771688da6319187', name: "bell" }), h("ul", { key: '25902705bcd6f537e3b74d1a84b5faad39d363e2' }, h("li", { key: '61bcf034fa2b6329bd2bc5d68d5c3aad7d218a3c', class: "text-start font-medium" }, localizedWords.entries.Lcz_Services), (_1 = app_store.property) === null || _1 === void 0 ? void 0 :
            _1.amenities.map(aminity => {
                if (aminity.amenity_type !== 'service') {
                    return null;
                }
                return (h("li", { class: "text-start", key: aminity.code }, aminity.description));
            })))))), ((_2 = app_store.property) === null || _2 === void 0 ? void 0 : _2.description.food_and_beverage) && (h("div", { key: '76a261f7de3637d1f436668fd8dceb0793c4c2ac', class: "flex items-center gap-4" }, h("ir-icons", { key: '3f62ea1cca48af53b0a672373e2153938660bbab', name: "utencils" }), h("p", { key: '188f5f1c1d7f77c4aeeb85751742b4e8aef4d5b4' }, h("span", { key: '0c28824018eac4a96c5c6d1f1ebdb5d8512ab2cc', class: "font-medium" }, localizedWords.entries['Lcz_FoodAndbeverage:'], " "), h("span", { key: 'b7b8383d5214af18a5f65ce90ddf15bafd853124', innerHTML: (_3 = app_store.property) === null || _3 === void 0 ? void 0 : _3.description.food_and_beverage })))), ((_5 = (_4 = app_store.property) === null || _4 === void 0 ? void 0 : _4.allowed_cards) === null || _5 === void 0 ? void 0 : _5.length) > 0 && (h("div", { key: 'a093f501088e4bad0e9f7bacd04a9d8c79d58cfb', class: "flex items-center gap-4" }, h("ir-icons", { key: 'b4e9c0246d2468f3e0ec86c633f02eea2e6aadfd', name: "credit_card" }), h("p", { key: 'cdfd1fab2e5de2f1caa32fe9da7b760441341a18' }, h("span", { key: '74a7eb54812eeb2c8aca459638434d4336ac9956', class: "font-medium" }, localizedWords.entries.Lcz_AcceptedCreditCards, " "), (_6 = app_store.property) === null || _6 === void 0 ? void 0 :
            _6.allowed_cards.map((card, index) => {
                var _a;
                return (h("span", { key: card.id }, card.name, index < ((_a = app_store.property) === null || _a === void 0 ? void 0 : _a.allowed_cards.length) - 1 && h("span", null, " - ")));
            })))), ((_7 = app_store.property) === null || _7 === void 0 ? void 0 : _7.description.important_info) && (h("div", { key: 'f57fbc5b3f2772a664d0f199527b5a1ca86fcbf4', class: "flex items-center gap-4" }, h("ir-icons", { key: '7c68261dbc3e1ad0a6da8dcb4687921b25ce04f9', name: "danger", svgClassName: "text-red-500" }), h("div", { key: 'f21e4aac10babe4589406f05a237fdb3e1d1fb69' }, h("p", { key: 'f56af25d2323c7161da3cfae4e28989c4c288a1c', innerHTML: (_8 = app_store.property) === null || _8 === void 0 ? void 0 : _8.description.important_info }), h("p", { key: 'ff20feb9d0dd3ab78e7a26f2bc24ac8e60ad3dbd', innerHTML: (_9 = app_store.property) === null || _9 === void 0 ? void 0 : _9.description.non_standard_conditions })))))));
    }
    static get is() { return "ir-facilities"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-facilities.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-facilities.css"]
        };
    }
}
//# sourceMappingURL=ir-facilities.js.map
