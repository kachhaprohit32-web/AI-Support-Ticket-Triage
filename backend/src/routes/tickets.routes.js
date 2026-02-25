const express = require('express');
const ticketsController = require('../controllers/tickets.controller');

const router = express.Router();

router.post('/analyze', ticketsController.analyzeAndCreateTicket);
router.get('/', ticketsController.getTickets);

module.exports = router;
