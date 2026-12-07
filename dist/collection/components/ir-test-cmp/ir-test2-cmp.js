import { Host, h } from "@stencil/core";
import { booking } from "./_data";
export class IrTest2Cmp {
    invoiceRef;
    render() {
        return (h(Host, { key: '590ac9c58be1db6d7de9e4546260e5d3b4fd8c82', style: { background: 'white' } }, h("ir-custom-button", { key: '6aee259b2f4e77ba7c994ddb0c26135f710e997d', onClickHandler: () => this.invoiceRef.openDrawer() }, "open"), h("ir-invoice", { key: '85b854b1641d9c005bd012828a4abd00460f875a', ref: el => (this.invoiceRef = el), booking: booking }), h("div", { key: 'ccf2ed708ff9b1b47bd545d3ae6a7f2dc9afb135', style: { background: 'white' } }, h("table", { key: '053266f1665505e7067ed7e102c254b718cbf2cd', class: "table ir-table ir-zebra-rows ir-hover-rows" }, h("caption", { key: '08b448f1fd8c5870244380fc00ee965fd891d201' }, "This", h("code", { key: '59a86fac1a86bc68c1ae26098e84e3ce2153f102' }, "<caption>"), "describes the table"), h("thead", { key: 'a7f54384e6daa30f5320cfa12aec238b320dc89c' }, h("tr", { key: '35ced2342904f84fa61bc7e812eba8a9b772b70a' }, h("th", { key: '7fe49f4c7100ced2ae5f6525ceed2e7696740a34' }, "First column"), h("th", { key: 'ed9eb59ba18ae7c73b388fc4b36e049e76452ee5' }, "Second column"), h("th", { key: '36662a67a8fb52c1d4054df011ad0c2729a8a562' }, "Third column"), h("th", { key: '75e0c81c0e88e78631d8d0ae4c667327759d90bb' }, "Final column"))), h("tbody", { key: '6f05f3df41ec305a7592e779ce4d7a467f5ab270' }, h("tr", { key: '77655a7572b384ff09dc2c7498499c41b22b28fa' }, h("td", { key: '57466e4f7af43f06c41110d64fabee3ab1772a63' }, "Data"), h("td", { key: 'd8f695e287483ca6990ae95beccfe156067d1bb9' }, "Data"), h("td", { key: 'b1c63a18ae9e2cf88c86ca1d99b1c75ca1112035' }, "Data"), h("td", { key: '596941bcabe575e4bfd2239d9157453ddc3759c8' }, "Data")), h("tr", { key: '5ee56e78a8733cf11c7f03ed5c08bf359a1eec96' }, h("td", { key: 'c9438d8bbfcc4864ee914c942e7f6176713a3e6b' }, "Data"), h("td", { key: '6ce528c574579909d3fb2d603f9c4737adbb10a8' }, "Data"), h("td", { key: '49b380424adb0f792e9b4fa2a18be6ca9b7c0c44' }, "Data"), h("td", { key: '6e283a8adb96fd196c73ffbd1fc338a22a87e6d4' }, "Data")), h("tr", { key: '14f2653536b4e8111a534b80dffe84329315edc7' }, h("td", { key: '4147c9ab27cc781af48a99e1d72fa05b31e9ee98' }, "Data"), h("td", { key: '3497eb42bc2ebe768fbfb15923b8b034ed51aae4' }, "Data"), h("td", { key: '82f2577366ff6f3bcc66e95618313a4ecbf7691a' }, "Data"), h("td", { key: '8a95c570b7a58be5d4454fdbae7f4f69a0b39177' }, "Data")), h("tr", { key: '6cbf36a43e7067b67feb76ffa15750110985dc0c' }, h("td", { key: '756cd1e94a78699a2eca0247ddac856e14f4105d' }, "Data"), h("td", { key: 'd3c79f9a61ac0e3dfc6731d412d5e704acaab0ab' }, "Data"), h("td", { key: '1d4b90fb5bc0d6e2e2a658068bb2dbe56b68078d' }, "Data"), h("td", { key: '4027a1876a6c73d27a05536b8588f883b2208a21' }, "Data")))))));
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
