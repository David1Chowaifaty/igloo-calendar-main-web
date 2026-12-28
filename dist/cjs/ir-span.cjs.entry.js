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
        return (index.h("span", { key: 'ac3ada067af0633dfc0101302c91a2a4fab6ab43' }, this.text));
    }
};

exports.ir_span = IrSpan;
