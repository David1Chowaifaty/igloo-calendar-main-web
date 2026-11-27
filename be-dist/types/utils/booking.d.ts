import { Agent } from "../models/property";
/** True when an agent settles the booking with the hotel, so the guest owes nothing through the booking engine. */
export declare const isAgentMode: (agent: Agent | null) => boolean;
