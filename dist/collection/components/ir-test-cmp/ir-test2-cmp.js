import { Host, h } from "@stencil/core";
import { booking } from "./_data";
export class IrTest2Cmp {
    invoiceRef;
    render() {
        return (h(Host, { key: 'b3c1b22e40d7413e1e8f5361fe8c8f0d161fdaeb', style: { background: 'white' } }, h("ir-custom-button", { key: '6c585118b2f584223fd0887d341545a9587149f3', onClickHandler: () => this.invoiceRef.openDrawer() }, "open"), h("ir-invoice", { key: '576c29b4d76348f95f1495374e901cca966f9478', ref: el => (this.invoiceRef = el), booking: booking }), h("div", { key: 'dd38e98d6e1d7ef712fbf6ad14dc8038b4557906', style: { background: 'white' } }, h("table", { key: '0fa86aa4ad87fb94643e01f1a010a734a1a042c0', class: "table ir-table ir-zebra-rows ir-hover-rows" }, h("caption", { key: 'cbc609e63c88fb20d0d8423536a6945beb60c4c0' }, "This", h("code", { key: 'a718402cad5e6d9e1a68d18fd6bc1f707fdf5f32' }, "<caption>"), "describes the table"), h("thead", { key: '53a42b7f4f078ad2bf12e4bfe61a2849f53b3a40' }, h("tr", { key: '5dd25276484973a399148ae2a081a33d2cc3927d' }, h("th", { key: 'be5612baa632a138fa044f872cbb3773d7eeae10' }, "First column"), h("th", { key: 'c67f57560d9f7579c3b88c7a551f60fc13f9aec6' }, "Second column"), h("th", { key: '3ac2b0aaf869b4e6f46744003931d7e670699b89' }, "Third column"), h("th", { key: '62111cd39f048dc9ff1e0adaf43f4b64d8ddb9fd' }, "Final column"))), h("tbody", { key: '4c2a5c00cd0e912a24f6806d7d284f79faa80157' }, h("tr", { key: 'ea2f21e50a6aacf3ba101809e5a4eaa8e6030261' }, h("td", { key: 'b9c6618b53f7b4777c6c43ac685afe5ac835cb0a' }, "Data"), h("td", { key: '0268368134b19fd292c00419b5081859c0c98323' }, "Data"), h("td", { key: 'e19afcd15a455c5efe96730378c00776b0238f76' }, "Data"), h("td", { key: '18c65a4f03e76c954358b9cd81e2f9b3522d58dc' }, "Data")), h("tr", { key: '254348cef703ef37c7f640d2131963fd6c8e141a' }, h("td", { key: 'fa6e49000a45f5e4a86d7aedee3ac3b4c20bf348' }, "Data"), h("td", { key: '861521557865c6d754363155ef9c8763b84c9499' }, "Data"), h("td", { key: '7f9ca13834bda22d2d02a8ecd8d6bdaf6d57eb1b' }, "Data"), h("td", { key: '6f8abb2d75f11ca7b45dfa9966cd02798955500b' }, "Data")), h("tr", { key: '4cc6e830d6714b98ba34eafe738c7d947a33b1a2' }, h("td", { key: '74415d15a7805f8a7af99acd4e257550288101c7' }, "Data"), h("td", { key: 'd10576ce0e4a79dd1a7a4ac03759d7f2d11f7774' }, "Data"), h("td", { key: '680c50d653bceaa83747fbdfb84b55003dd41b96' }, "Data"), h("td", { key: '5ad6b4d3ba9906adbccd30060a3b4e9c2da7f63e' }, "Data")), h("tr", { key: '79a7e1bab10a1dac06ce0140e4c401efeb087be5' }, h("td", { key: 'cfc840b00b00741cba5b2348991f8e3067c54fb7' }, "Data"), h("td", { key: '73da65c8e8eee9f0ddeddb81296f78b5195f9954' }, "Data"), h("td", { key: 'a8df06fc76b9451153fc7854847abf31db7fb9e6' }, "Data"), h("td", { key: '53832f43ebc951ba4f9a82487a255ea06eab3c2d' }, "Data")))))));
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
