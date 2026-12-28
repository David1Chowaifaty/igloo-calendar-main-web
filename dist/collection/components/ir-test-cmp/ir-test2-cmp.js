import { Host, h } from "@stencil/core";
import { booking } from "./_data";
export class IrTest2Cmp {
    invoiceRef;
    render() {
        return (h(Host, { key: 'bac3f40d1ceef845cc682e4193c78aca9aaa29e5', style: { background: 'white' } }, h("ir-custom-button", { key: '3b963199483666d9f2342d278406a9c352af4f01', onClickHandler: () => this.invoiceRef.openDrawer() }, "open"), h("ir-invoice", { key: 'b5ef83489117b62f5a2aa3574105d900f09c1c25', ref: el => (this.invoiceRef = el), booking: booking }), h("div", { key: 'ed957bad8a53e769ea12e3b7efbc9ed55f146a16', style: { background: 'white' } }, h("table", { key: 'bcaf3972bbc007ee4ac6933b0a1f73173b9b93cb', class: "table ir-table ir-zebra-rows ir-hover-rows" }, h("caption", { key: 'a6ef2436d1b05fe67a507fa86a9543aa06ad558a' }, "This", h("code", { key: '16943bb02131ac550bb428fb8eec4cf80cbfac07' }, "<caption>"), "describes the table"), h("thead", { key: '5965a165522af76027af0148289661d9a3e77b20' }, h("tr", { key: '8452a3e8cc0920c67fb0eb9e1631fe2c095b276c' }, h("th", { key: 'fb9587f9ca7d4facd3616a68dcae4ebc70ca1c3e' }, "First column"), h("th", { key: 'e0ecd3d5e4f3086a7c012322e8e5debec85cf111' }, "Second column"), h("th", { key: 'ee9e65d88ba3cb3eedef1210c81c59a6e41814fe' }, "Third column"), h("th", { key: 'c36925c1241cd854dddffd0fc87db708233fed15' }, "Final column"))), h("tbody", { key: '0b55ec815c642f80550e494edab7ca946c6d2844' }, h("tr", { key: 'b7bae31edfd316fd79b0d30c896860d58965443a' }, h("td", { key: 'd8369ccf0a6dcbd4658b97500d955e43284cc600' }, "Data"), h("td", { key: 'd43c0e00ea054aa296684a47e129efee48914735' }, "Data"), h("td", { key: 'cf5257cce801e285e85760e0699b96a05ef32b28' }, "Data"), h("td", { key: 'fe99d841af9d916d00187297534424896e4326bf' }, "Data")), h("tr", { key: 'e78dd7caad80314810fb015b8ac4133d7d497396' }, h("td", { key: 'e42cf2b1cf3877dd679afb5f398145391f6e0b6b' }, "Data"), h("td", { key: '046dd2d2d7caa8043948addaf5543d64fb059684' }, "Data"), h("td", { key: '5300b868c5726dac7ba47b559522ff5c6e2216b5' }, "Data"), h("td", { key: 'f78963cb1f9c80ef60414aeafa2de9edb83900fa' }, "Data")), h("tr", { key: 'd4967dffd7f4a063397741008ba33047501b82ac' }, h("td", { key: '7370e4cef233f52739e4d67f475b3c92f71adb7a' }, "Data"), h("td", { key: 'eb03f4e40a81bc934d682809f00aee29144155cc' }, "Data"), h("td", { key: '5d27355bc6c71a6016abf7964a5d77a2d777ce4f' }, "Data"), h("td", { key: 'f966b66d95c332ded88acd39beedbbec181f9d1d' }, "Data")), h("tr", { key: '4474baaabc1f274879d64c13512d36cbfe8b9a05' }, h("td", { key: '1648a2186861e65e65f438a28d487b04776e21c8' }, "Data"), h("td", { key: 'cc5a38bf23dcafb1eb2f9d1f25c1cb528c90903d' }, "Data"), h("td", { key: '50a6cca06546d6ae8c7b9396b8bc22d3f72ca706' }, "Data"), h("td", { key: '3d817ee3db5dcf7309024a0f24be785c961460d4' }, "Data")))))));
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
