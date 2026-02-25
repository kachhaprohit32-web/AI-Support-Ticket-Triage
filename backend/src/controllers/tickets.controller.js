const ticketsService = require('../services/tickets.service');

async function analyzeAndCreateTicket(req, res) {
    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }

        const ticket = await ticketsService.processTicket(message);
        res.status(201).json(ticket);
    } catch (error) {
        res.status(500).json({ error: 'Failed to process ticket' });
    }
}

async function getTickets(req, res) {
    try {
        const limit = parseInt(req.query.limit, 10) || 50;
        const tickets = await ticketsService.getRecentTickets(limit);
        res.status(200).json(tickets);
    } catch (error) {
        res.status(500).json({ error: 'Failed to retrieve tickets' });
    }
}

module.exports = {
    analyzeAndCreateTicket,
    getTickets
};
