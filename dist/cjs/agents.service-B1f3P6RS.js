'use strict';

var axios = require('./axios-EresIryl.js');
var type = require('./type-CGs9vIqN.js');

class AgentsService {
    async getExposedAgents(props) {
        const payload = type.ExposedAgentsPropsSchema.parse(props);
        const { data } = await axios.axios.post('/Get_Exposed_Agents', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    async getExposedAgent(props) {
        const payload = type.ExposedAgentPropsSchema.parse(props);
        const { data } = await axios.axios.post('/Get_Exposed_Agent', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    /**
     * Creates or updates an agent.
     * Pass `skipValidation` for partial updates of an already-persisted agent (e.g. toggling `is_active`
     * from the table), where the stored record may not satisfy the editor form's schema.
     */
    async handleExposedAgent(props, { skipValidation = false } = {}) {
        const payload = skipValidation ? props : type.HandleExposedAgentPropsSchema.parse(props);
        const { data } = await axios.axios.post('/Handle_Exposed_Agent', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
}

exports.AgentsService = AgentsService;
