import { Host, h } from "@stencil/core";
import { booking } from "./_data";
export class IrTest2Cmp {
    invoiceRef;
    render() {
        return (h(Host, { key: '4ecf3a78bbc02f052514b4367bb97438b47ebb9f', style: { background: 'white' } }, h("ir-custom-button", { key: '2603a5ac1f4f34df951f785eff3b2271caa37d79', onClickHandler: () => this.invoiceRef.openDrawer() }, "open"), h("ir-invoice", { key: '4f773caf9dc17d0d51df43edd97b92ab1fbfbd86', ref: el => (this.invoiceRef = el), booking: booking }), h("div", { key: 'b4c22710e0ee52a17ad9f4a6adad6d822bb6ecd9', style: { background: 'white' } }, h("table", { key: '12ac28b0592fc7f69eba34d91cc6ef1cf2de1730', class: "table ir-table ir-zebra-rows ir-hover-rows" }, h("caption", { key: '866acd71c329539014a7eced53722fcd4a1d8b0d' }, "This", h("code", { key: 'e42ecccb1a8b95ccca3f4a663865fc2545f6de08' }, "<caption>"), "describes the table"), h("thead", { key: '9d86ecdb436fef8c4ed9240a0b297fec62231d3b' }, h("tr", { key: 'c05ea64f8bff9cd38680e63e652990140acf455a' }, h("th", { key: '70d0a47616fb50ba626231e6710711fc4ab01e84' }, "First column"), h("th", { key: '7ddb2c294871a4cc8b19a6312573a58ca6247629' }, "Second column"), h("th", { key: '45bcde7e9a829367a222f22406e8fdbd6a5032f9' }, "Third column"), h("th", { key: 'b967d4d5b16913792a0aafd45b19b3ecc88dff3e' }, "Final column"))), h("tbody", { key: '9bb6953b475ca33947b4d93597f28e37fbfd8a9f' }, h("tr", { key: '4e3d35ac99885eaa0568c54d04cbbafe6875eb29' }, h("td", { key: 'b1127cbc4e07725f400045d081d8ebbfb3fdae6a' }, "Data"), h("td", { key: 'ce06e2f4495e9a73756be779ae74e69abb6c8ddc' }, "Data"), h("td", { key: '2739d39eb183fc78f02a9cdc6d61c241e375e6b9' }, "Data"), h("td", { key: '17680bc376bf3879842b0786f97171c3ab3f2b2c' }, "Data")), h("tr", { key: '7190c43e755438a929e49af6229b532382480aed' }, h("td", { key: '732a00c8bb9fcd867e166b60689c6fc12be503a5' }, "Data"), h("td", { key: 'a929a2f43c1e5488404a99e9c61e185fbaa1ce78' }, "Data"), h("td", { key: 'ea240f61c62677898147dabfd98263c88fe6d374' }, "Data"), h("td", { key: 'ea93d40fadfddfbb25be22de9fb257f21c84500f' }, "Data")), h("tr", { key: 'a4775c9c40432fcb5ccb5651595f94de51dba022' }, h("td", { key: 'e06560455f417f6773da4cd2f4bab5f4e6a161e1' }, "Data"), h("td", { key: '69afdc939209f19d980df886f0755e1b7a2b9161' }, "Data"), h("td", { key: 'a745f1f9bf6badc0803eba042039ee911c0a6035' }, "Data"), h("td", { key: 'a7ac20c301b05bd8e6b3cb74ff46766bd22a65ab' }, "Data")), h("tr", { key: '8f40294e494495094e47f53b451a30144fecf7b7' }, h("td", { key: '4dbe2f1c47e188274cab84925f420ca71b72f5b7' }, "Data"), h("td", { key: '80d2633bc5e19400dadf67e8dbdf8fbcdc83cdd9' }, "Data"), h("td", { key: '51f2610103cb79b38874e094f380869261283167' }, "Data"), h("td", { key: 'f43e400ef109ffac2d99adfbe9533e1d0103ead1' }, "Data")))))));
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
