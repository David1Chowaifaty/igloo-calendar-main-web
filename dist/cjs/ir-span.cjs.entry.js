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
        return (index.h("span", { key: 'c036b975756b405fe14aad4eed634711fa054c7e' }, this.text));
    }
};

exports.ir_span = IrSpan;
