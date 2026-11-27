/** True when an agent settles the booking with the hotel, so the guest owes nothing through the booking engine. */
export const isAgentMode = (agent) => {
    return !!agent && agent.payment_mode.code !== '002';
};
//# sourceMappingURL=booking.js.map
