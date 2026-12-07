import { a as axios } from './axios-B50ozOIF.js';
import { E as ExposedAgentsPropsSchema, a as ExposedAgentPropsSchema, H as HandleExposedAgentPropsSchema } from './type-B558UoTO.js';

class AgentsService {
    async getExposedAgents(props) {
        const payload = ExposedAgentsPropsSchema.parse(props);
        const { data } = await axios.post('/Get_Exposed_Agents', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    async getExposedAgent(props) {
        const payload = ExposedAgentPropsSchema.parse(props);
        const { data } = await axios.post('/Get_Exposed_Agent', payload);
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
        const payload = skipValidation ? props : HandleExposedAgentPropsSchema.parse(props);
        const { data } = await axios.post('/Handle_Exposed_Agent', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
}

export { AgentsService as A };
