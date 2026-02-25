const express = require('express');
const cors = require('cors');
const { getDb } = require('./src/db');
const ticketRoutes = require('./src/routes/tickets.routes');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/tickets', ticketRoutes);

// Database init and server start
getDb().then(() => {
    app.listen(PORT, () => {
        console.log(\`Support Triage Backend running on port \${PORT}\`);
  });
}).catch(err => {
  console.error('Failed to initialize database:', err);
  process.exit(1);
});
