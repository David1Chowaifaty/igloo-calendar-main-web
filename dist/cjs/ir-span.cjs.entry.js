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
        return (index.h("span", { key: '2145dba019f11952e63ec4cefbaabc001250f10d' }, this.text));
    }
};

exports.ir_span = IrSpan;
