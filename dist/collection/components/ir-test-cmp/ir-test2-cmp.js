import { Host, h } from "@stencil/core";
import { booking } from "./_data";
export class IrTest2Cmp {
    invoiceRef;
    render() {
        return (h(Host, { key: 'f4f7a391e35ba8291c8a53301da054961f0441df', style: { background: 'white' } }, h("ir-custom-button", { key: 'f43b1f80ac984c21625fde983d60559d0809046f', onClickHandler: () => this.invoiceRef.openDrawer() }, "open"), h("ir-invoice", { key: '5530c492f6884d6357849d42ed82a5ae8b4ac0fa', ref: el => (this.invoiceRef = el), booking: booking }), h("div", { key: '122b48a3fa22da7cd4408272879c748cca980d1d', style: { background: 'white' } }, h("table", { key: '2b0d50db8d6d7e7fc8d4bf8b4de510f3da821cad', class: "table ir-table ir-zebra-rows ir-hover-rows" }, h("caption", { key: '30299456e3ddd27b3327e5fee4e02b631e14b4ed' }, "This", h("code", { key: '43cf445d51be131737f62f3d3f44cedf235dd3dd' }, "<caption>"), "describes the table"), h("thead", { key: 'c756e363fcd0bfc52fb21dbfee04f57637ec748d' }, h("tr", { key: '1414ea3db342c4621866710c3aec1d0119cd056f' }, h("th", { key: 'dc44f032fb036395fbb5710774ff1d8cdc025a1c' }, "First column"), h("th", { key: '095b27b024a4191241fd2e55d40cf87a57a142e1' }, "Second column"), h("th", { key: '006808ddfbf697539f418bf568aafb9033efcee7' }, "Third column"), h("th", { key: '6f9c8df7058038db0d40533d51b4ec11d43ea4c8' }, "Final column"))), h("tbody", { key: 'a3e71cd7f17324ae60ef92ed7f494543539ee39d' }, h("tr", { key: '9019c257d37515e122cf4294838cfd4f5b858f07' }, h("td", { key: '6788bb43944a8fb8783e06b17a603e0bbdb65e58' }, "Data"), h("td", { key: 'dac8db8ac022806b2192131b48f62376948933fe' }, "Data"), h("td", { key: 'c9844d0d05ab4b7d16d9c0928006e2ba7771d8b8' }, "Data"), h("td", { key: '33c0c5896b0e2aca60fd8b9ae702c546a062ba6e' }, "Data")), h("tr", { key: '20ae6d6f79d8323468a84f71bde44350cb0ab2ef' }, h("td", { key: '58548833994a28ac7ae560ba578af8e66a6fb0bc' }, "Data"), h("td", { key: '61ed0a4d82fd0f789acc0059689b41e348cbf1f5' }, "Data"), h("td", { key: '49990bf0ed5ac47e66802c010d0c43afb86882a9' }, "Data"), h("td", { key: 'e4986b2337e00144f8305f173b98056aa84298aa' }, "Data")), h("tr", { key: '17e4e8ddd40319131e978caa2e6c4c91127db083' }, h("td", { key: 'c1ba7f6b088d01e1882ebbcebeed39c94ef079a6' }, "Data"), h("td", { key: 'd6aa37597299741136609b7ff976f6190638e70e' }, "Data"), h("td", { key: '670f350a3ea7eca41e1bb7788f6d626d8d6d16c7' }, "Data"), h("td", { key: '68300253940ed21617142201b97e5a36b1dd3470' }, "Data")), h("tr", { key: '44fa4155e3639deec0134fd586bbe6d812479a14' }, h("td", { key: 'dde5f04c2add495893848eb0c3cf8d4e0df3d7c2' }, "Data"), h("td", { key: '1264107b2788afbbee7f85b4cc088dd916f06e5e' }, "Data"), h("td", { key: '47936d96066e1e000ce333b0cb5588a49d446be8' }, "Data"), h("td", { key: 'ed3a4237a0b9778f0979c9d38aca13058471511a' }, "Data")))))));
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
