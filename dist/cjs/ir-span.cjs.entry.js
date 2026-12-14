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
        return (index.h("span", { key: 'df27cfa34235c347397b889c7b63dce0ca9b978e' }, this.text));
    }
};

exports.ir_span = IrSpan;
