import { Host, h } from "@stencil/core";
import { booking } from "./_data";
export class IrTest2Cmp {
    invoiceRef;
    render() {
        return (h(Host, { key: 'aa1dc0decb8960a0be33ea906112c45b6439e55a', style: { background: 'white' } }, h("ir-custom-button", { key: '3ae96d7ba152497e62d466320e4389acb6afdb6e', onClickHandler: () => this.invoiceRef.openDrawer() }, "open"), h("ir-invoice", { key: '031679b1d6eb9a6d872f544c0cb4ececf49e2f0e', ref: el => (this.invoiceRef = el), booking: booking }), h("div", { key: 'a82e86d0c8958b0dbf5e169e46f6e4f4e732fdb8', style: { background: 'white' } }, h("table", { key: '4c11187e88aba6ebf646739a06cf216b8729aca5', class: "table ir-table ir-zebra-rows ir-hover-rows" }, h("caption", { key: '33ea1a2cb0af6456bba703d5e3ba64d8da7b75f7' }, "This", h("code", { key: '01c603b441a5b2eaceefa0059f16f7d66814ca5c' }, "<caption>"), "describes the table"), h("thead", { key: '69c7f316ace008c26d18fb7bfcad7ac99f1edfb4' }, h("tr", { key: '33cc9617544c9a06ffb49430147cf03d1e7ec19c' }, h("th", { key: 'e741a3c56f832434f936b27b39df531a2a6d6461' }, "First column"), h("th", { key: '88faa621f1af666ee3f5cbef4e30219efb013ea8' }, "Second column"), h("th", { key: '8e648b8e461d710fee050248d23bd191056971a6' }, "Third column"), h("th", { key: '0ce42c6decc490ed0821bdb31903aae5f3e7b95c' }, "Final column"))), h("tbody", { key: '20683431c4878ff926c6a1f5d71fd457b031706b' }, h("tr", { key: 'defbd09ea6ad1fdd08841907798f5f53f1cd3d1c' }, h("td", { key: 'f06d6e13d074bfd43a67e61eab6872e54db56b98' }, "Data"), h("td", { key: '5d6a7d5b6bd08abedda07fce0926832187819046' }, "Data"), h("td", { key: '6c80192cfe199752c58b4cec4596a660a873bea6' }, "Data"), h("td", { key: 'e370d209bc6bb541dfd520d3fc01c7d5cc2d1fcd' }, "Data")), h("tr", { key: '4ad1f9c8a1930591fb3efb09d627c21f5e922e50' }, h("td", { key: '755a977d393da9504993bae8c24f40c58031600a' }, "Data"), h("td", { key: '2c577554ca45516c0025d615fdc2d59f320305d9' }, "Data"), h("td", { key: 'c23ffabd852887d43f9e3901ee651d0b9174c546' }, "Data"), h("td", { key: '057da5069cdb81e1b02896c349cd27468c4cfd7c' }, "Data")), h("tr", { key: '7dbddb9a856be23db45a6adf1d8fda6bd9e68886' }, h("td", { key: '28d5bf668e9b03fe0e3b509fb6f97268bb97afe4' }, "Data"), h("td", { key: '14e5288304ff789762eda233403fbef4608d9254' }, "Data"), h("td", { key: 'afdc51195c2be345f298f628621c2de7076d10ba' }, "Data"), h("td", { key: 'eb407c8cdb70119b62839ce8358c6cb39e2fd6d2' }, "Data")), h("tr", { key: '54bb2e00aee882683261e1ae744d2131488e45bd' }, h("td", { key: 'db1ff9fab0a87f3a88bafe40cdb9b69438c0801d' }, "Data"), h("td", { key: '95022c3c9835b1377e6afa1feb763f265f702817' }, "Data"), h("td", { key: 'e6ca722cad90d857cffcb9de2fdb549464ae04be' }, "Data"), h("td", { key: '975d6a4f1560457cdf6a237fadc2f50890fb0bfe' }, "Data")))))));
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
