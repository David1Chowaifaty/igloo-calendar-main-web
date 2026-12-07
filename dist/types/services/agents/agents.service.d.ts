import { Agent, Agents, ExposedAgentProps, ExposedAgentsProps, HandleExposedAgentProps } from './type';
export declare class AgentsService {
    getExposedAgents(props: ExposedAgentsProps): Promise<Agents>;
    getExposedAgent(props: ExposedAgentProps): Promise<Agent>;
    /**
     * Creates or updates an agent.
     * Pass `skipValidation` for partial updates of an already-persisted agent (e.g. toggling `is_active`
     * from the table), where the stored record may not satisfy the editor form's schema.
     */
    handleExposedAgent(props: HandleExposedAgentProps, { skipValidation }?: {
        skipValidation?: boolean;
    }): Promise<any>;
}
