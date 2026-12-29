import { Host, h } from "@stencil/core";
import { booking } from "./_data";
export class IrTest2Cmp {
    invoiceRef;
    render() {
        return (h(Host, { key: 'b457daf9b556a534e2c818c3f572f9fc0f3fab04', style: { background: 'white' } }, h("ir-custom-button", { key: '1871caa49e897c1af25b48339dd967195c7c77f0', onClickHandler: () => this.invoiceRef.openDrawer() }, "open"), h("ir-invoice", { key: '37cfcf1ed71f87e24b3f373520e53f655ac926b4', ref: el => (this.invoiceRef = el), booking: booking }), h("div", { key: '635e89b7613044376f1f4c95168ad866914e9ad0', style: { background: 'white' } }, h("table", { key: '1dbabea0a0ff9ed39b15b0b920568e97654b6cd1', class: "table ir-table ir-zebra-rows ir-hover-rows" }, h("caption", { key: '68d96298c88fb3a78caa7807658cfaeb007deeb6' }, "This", h("code", { key: 'a6f1677fd796128be3664616924c5a621bffbab2' }, "<caption>"), "describes the table"), h("thead", { key: 'ec1aaa9a40b14d8a5f8c320fcc2b62a2c02fb04c' }, h("tr", { key: '8d24505ba7b554cd0dbb6fffd45eb4ba5fa217e0' }, h("th", { key: 'b0ff7fb16f4eebdddf69edf4e5528aafdccba47a' }, "First column"), h("th", { key: 'f92afdb1b6d742b2bd52a331780926bd4506c3ef' }, "Second column"), h("th", { key: 'f13037f0dec90d6814b7c099b549f63d2313b8bc' }, "Third column"), h("th", { key: '7fe95493a24636827f16f53c02a1b778bc4358cd' }, "Final column"))), h("tbody", { key: 'ae7c65b76b38815f4ab92c74dc549ee828c2f770' }, h("tr", { key: '3e3cd76c117a92fd4758d9a0c8d7e7f0057ec6be' }, h("td", { key: 'd906535e105d633e4ffd3498bebdbe5c29f8466d' }, "Data"), h("td", { key: '0f6412ee788a9ad0d5da6a47abffb3a5e789dc1c' }, "Data"), h("td", { key: 'e2343d27bd3fdad00395a8e7c971b01dfb531b86' }, "Data"), h("td", { key: 'cb0b6c7531652060fdc90d6d5735b8b76034581c' }, "Data")), h("tr", { key: 'a884b2b0814df394e1ff1fb7805aebcbe4881ee4' }, h("td", { key: 'f24b7b815a2c2286a85b30abc66b7b0220a7a0d9' }, "Data"), h("td", { key: 'dc5ed2995379330a39fadc96f1a77568f28f7070' }, "Data"), h("td", { key: 'eab60dd290446f856b6467fe0209aaf194679474' }, "Data"), h("td", { key: '4606f9703ff01543b122a96490e564d26615494e' }, "Data")), h("tr", { key: 'e684cef514335267faebc01b5c13ffa2a520eb33' }, h("td", { key: '54bd09ecd79f02c4d2e639f5f27d9e94fce2507f' }, "Data"), h("td", { key: 'cd69a66fa08375184ac0392e1254ca1410448207' }, "Data"), h("td", { key: '21f050fe812392481bb988a6c211e0cf91393d5b' }, "Data"), h("td", { key: '748d76342e09e236c8bf18a0f3d82c7e8e7e3da4' }, "Data")), h("tr", { key: 'b3b47b50a74232578ab258a5a45d3fdce9c212be' }, h("td", { key: '30a655ea24f9e95efc179b777b483f11216cddf2' }, "Data"), h("td", { key: '624c76f49bed4d05a2f6221b764e9d603e19c71a' }, "Data"), h("td", { key: '7fa3d6e5fd7f3a6e83ab91df67e508b090bd3d72' }, "Data"), h("td", { key: '3e9267bd584a1a63414c312459f48ba3fac542ef' }, "Data")))))));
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
