'use strict';

var index = require('./index-DHtMR1k2.js');

const IrSpan = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    text;
    connectedCallback() { }
    disconnectedCallback() { }
    render() {
        return (index.h("span", { key: 'd13ac1e613b9529d7c0673ac69b7f1c467f7ff44' }, this.text));
    }
};

exports.ir_span = IrSpan;
