'use strict';

var index = require('./index-IDeZZwEK.js');

const IrSpan = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    text;
    connectedCallback() { }
    disconnectedCallback() { }
    render() {
        return (index.h("span", { key: '65e72203500a8100ff64023d03c35dbc799e4cbb' }, this.text));
    }
};

exports.ir_span = IrSpan;
