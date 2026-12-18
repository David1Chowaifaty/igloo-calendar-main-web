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
        return (index.h("span", { key: '370a909a84d4dcbcae855abb30e2aa96cd995b44' }, this.text));
    }
};

exports.ir_span = IrSpan;
