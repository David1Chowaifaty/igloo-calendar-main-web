'use strict';

var index = require('./index-CHsnZg7P.js');

const IrSpan = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    text;
    connectedCallback() { }
    disconnectedCallback() { }
    render() {
        return (index.h("span", { key: 'e4b8667d19f70ef7d9a34e6d20b1a928318ab220' }, this.text));
    }
};

exports.ir_span = IrSpan;
