const { getDb } = require('../db');
const { analyzeTicket } = require('./analyzer');

async function processTicket(message) {
  if (!message || typeof message !== 'string') {
    throw new Error('Invalid message provided');
  }

  // Analyze the ticket message
  const analysis = analyzeTicket(message);

  // Save to DB
  const db = await getDb();

  const signalsStr = JSON.stringify(analysis.signals);

  const result = await db.run(
    `INSERT INTO tickets (message, category, priority, signals, confidenceScore) 
     VALUES (?, ?, ?, ?, ?)`,
    [message, analysis.category, analysis.priority, signalsStr, analysis.confidenceScore]
  );

  return {
    id: result.lastID,
    message,
    ...analysis
  };
}

async function getRecentTickets(limit = 50) {
  const db = await getDb();
  const rows = await db.all('SELECT * FROM tickets ORDER BY createdAt DESC LIMIT ?', [limit]);

  // Parse JSON signals back out
  return rows.map(row => ({
    ...row,
    signals: JSON.parse(row.signals)
  }));
}

module.exports = {
  processTicket,
  getRecentTickets
};
