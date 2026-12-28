'use strict';

var index = require('./index-DHtMR1k2.js');

const irAgentAssignmentDialogCss = () => `.sc-ir-agent-assignment-dialog-h{display:block}`;

const IrAgentAssignmentDialog = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'ff95000d397982f44a2bd6009985737079a6d516' }, index.h("slot", { key: '5eae20b8adf695a7d65518cf18f2a04c111fab75' })));
    }
};
IrAgentAssignmentDialog.style = irAgentAssignmentDialogCss();

exports.ir_agent_assignment_dialog = IrAgentAssignmentDialog;
