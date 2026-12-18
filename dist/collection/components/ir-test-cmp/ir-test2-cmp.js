import { Host, h } from "@stencil/core";
import { booking } from "./_data";
export class IrTest2Cmp {
    invoiceRef;
    render() {
        return (h(Host, { key: 'a7e1a2fcf607240cb106374a6cbf3f13ef1ed93e', style: { background: 'white' } }, h("ir-custom-button", { key: '02083eeb181d3cc1ed67b1341a2378feb726fcc2', onClickHandler: () => this.invoiceRef.openDrawer() }, "open"), h("ir-invoice", { key: '6e39f50d1c659fbf5208e3c907bf34bee653af31', ref: el => (this.invoiceRef = el), booking: booking }), h("div", { key: '597c069117a27d4fedb7685fea935cb14336de94', style: { background: 'white' } }, h("table", { key: 'b33c8efd5cd8002178a5156c4adfea90075aebae', class: "table ir-table ir-zebra-rows ir-hover-rows" }, h("caption", { key: '6b3a258199b8805e616c585f14d3fa14c0bfedbb' }, "This", h("code", { key: 'fa726d2ad10f1fa1a5983074b40de144c692ee9b' }, "<caption>"), "describes the table"), h("thead", { key: '27cc12121271fbecd224c161e41e8c80e4f30138' }, h("tr", { key: '8e4c2fde397414c2b8ba637824a101d16b429f20' }, h("th", { key: '016df3c0b20e3ec3bf29424ff0276c675599557f' }, "First column"), h("th", { key: 'e167407959262cfb4a07ba433057ca170dd532b4' }, "Second column"), h("th", { key: 'dc163c52cc81189b9b144c0dfd4a62a5180888a2' }, "Third column"), h("th", { key: 'bbc2553100f831a028fa80c87ddb132e04ac6e9f' }, "Final column"))), h("tbody", { key: '680db4782a327bbbbe67cb9c6f867df88e22ab1d' }, h("tr", { key: '14a14a03a829c9fe3151e387f5290ebeabb58393' }, h("td", { key: 'a78a67c9022fad0ef2ced7209a57f251127428de' }, "Data"), h("td", { key: '10db26ed8cd753504edc17139987a864dbe94f27' }, "Data"), h("td", { key: '360c1803e9ad4d1dfa702157087f7def4942ac84' }, "Data"), h("td", { key: '1312fd7bd7cb5c2bc6e01fd81ba14abe98e6f9e4' }, "Data")), h("tr", { key: 'bfc80194a57ae787e239b0f6140a935ee7d87789' }, h("td", { key: '675221bbf84340f5ef0564e1e4ffab98983c9b00' }, "Data"), h("td", { key: '6e1cefcdf60173410f78def9d8aebab5c7a4cfe7' }, "Data"), h("td", { key: '60f559b2f203bcd57c41e206a05bb8473c925e0f' }, "Data"), h("td", { key: '9896762694c7b1f2095a5c06c6361d262a6f95f6' }, "Data")), h("tr", { key: 'ad1bbf21e9708035869a205067d1bc891b43b6bb' }, h("td", { key: 'd9b73994bfdb1adbeff5c8820ee12f3771575345' }, "Data"), h("td", { key: '672cf1f28f22bd2e4963e6dd9a0cefc60af8c279' }, "Data"), h("td", { key: '6083a523cde663a8e11ac392a16e01e0b8e33b2f' }, "Data"), h("td", { key: '4751c510568f77fb83b0be2d82c49eb20c200761' }, "Data")), h("tr", { key: '71b96a2ba59d6fe19e61a1c728e35a5d8dbc0c3f' }, h("td", { key: '7fd11e666c0382d1ea52f9f888d7256635156132' }, "Data"), h("td", { key: '4b6c5df05185b3b00c8e7914f178ee906d7371da' }, "Data"), h("td", { key: '8aa1cc1aee5074c054cb80e80d3f3f5c995aa930' }, "Data"), h("td", { key: 'ecf3127dc88c41237aa0368dc9fae24b824f06e7' }, "Data")))))));
    }
    static get is() { return "ir-test2-cmp"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-test-cmp.css", "../../common/table.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-test-cmp.css", "../../common/table.css"]
        };
    }
}
