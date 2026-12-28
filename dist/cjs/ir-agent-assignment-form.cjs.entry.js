'use strict';

var index = require('./index-DHtMR1k2.js');

const irAgentAssignmentFormCss = () => `.sc-ir-agent-assignment-form-h{display:block}`;

const IrAgentAssignmentForm = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'd18c798b3e6f1f5194cd52f2ca6f1be8347a63c3' }, index.h("slot", { key: '3624a8e9fe266cafcd8ac628aaf43813c5cd57aa' })));
    }
};
IrAgentAssignmentForm.style = irAgentAssignmentFormCss();

exports.ir_agent_assignment_form = IrAgentAssignmentForm;
